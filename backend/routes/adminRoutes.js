import { Router } from 'express';
import News from '../models/News.js';
import { register, login, getMe, updateMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { wrap } from '../middleware/wrap.js';

const router = Router();

// Admin registration sirf Postman se, header "x-admin-secret" ke saath
const checkSecret = (req, res, next) =>
  req.headers['x-admin-secret'] === process.env.ADMIN_SECRET
    ? next()
    : res.status(403).json({ message: 'Invalid admin secret' });

router.post('/register', checkSecret, upload.single('profilePic'), register('admin'));
router.post('/login', login('admin'));
router.get('/me', protect('admin'), getMe);
router.put('/me', protect('admin'), upload.single('profilePic'), updateMe);

// Posted news management
router.get('/news', protect('admin'), wrap(async (req, res) => {
  const news = await News.find().populate('author', 'fullName email').sort({ createdAt: -1 });
  res.json(news);
}));

const setStatus = (status) => wrap(async (req, res) => {
  const news = await News.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!news) return res.status(404).json({ message: 'News not found' });
  res.json(news);
});
router.patch('/news/:id/approve', protect('admin'), setStatus('approved'));
router.patch('/news/:id/disapprove', protect('admin'), setStatus('pending'));

router.delete('/news/:id', protect('admin'), wrap(async (req, res) => {
  const news = await News.findByIdAndDelete(req.params.id);
  if (!news) return res.status(404).json({ message: 'News not found' });
  res.json({ message: 'News deleted' });
}));

export default router;
