import { Router } from 'express';
import News from '../models/News.js';
import { protect } from '../middleware/auth.js';
import { wrap } from '../middleware/wrap.js';

const router = Router();
const pick = ({ title, description, image, category, city }) => ({ title, description, image, category, city });

// Public: sirf approved news (search, category, city filter ke saath)
router.get('/', wrap(async (req, res) => {
  const { q, category, city, limit } = req.query;
  const filter = { status: 'approved' };
  if (category) filter.category = category;
  if (city) filter.city = city;
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ title: rx }, { description: rx }];
  }
  const news = await News.find(filter)
    .populate('author', 'fullName')
    .sort({ createdAt: -1 })
    .limit(Math.min(Number(limit) || 50, 100));
  res.json(news);
}));

// Logged-in user ki apni news
router.get('/mine', protect('user'), wrap(async (req, res) => {
  res.json(await News.find({ author: req.user.id }).sort({ createdAt: -1 }));
}));

router.get('/mine/:id', protect('user'), wrap(async (req, res) => {
  const news = await News.findOne({ _id: req.params.id, author: req.user.id });
  if (!news) return res.status(404).json({ message: 'News not found' });
  res.json(news);
}));

router.get('/:id', wrap(async (req, res) => {
  const news = await News.findOne({ _id: req.params.id, status: 'approved' }).populate('author', 'fullName');
  if (!news) return res.status(404).json({ message: 'News not found' });
  res.json(news);
}));

router.post('/', protect('user'), wrap(async (req, res) => {
  const data = pick(req.body);
  if (!data.title || !data.description || !data.category) {
    return res.status(400).json({ message: 'Title, description and category are required' });
  }
  const news = await News.create({ ...data, author: req.user.id, status: 'pending' });
  res.status(201).json(news);
}));

router.put('/:id', protect('user'), wrap(async (req, res) => {
  const news = await News.findOne({ _id: req.params.id, author: req.user.id });
  if (!news) return res.status(404).json({ message: 'News not found' });
  Object.entries(pick(req.body)).forEach(([k, v]) => { if (v !== undefined) news[k] = v; });
  news.status = 'pending'; // edit ke baad admin ko dobara approve karna hoga
  await news.save();
  res.json(news);
}));

router.delete('/:id', protect('user'), wrap(async (req, res) => {
  const news = await News.findOneAndDelete({ _id: req.params.id, author: req.user.id });
  if (!news) return res.status(404).json({ message: 'News not found' });
  res.json({ message: 'News deleted' });
}));

export default router;
