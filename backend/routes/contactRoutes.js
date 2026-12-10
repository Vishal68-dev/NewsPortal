import { Router } from 'express';
import Contact from '../models/Contact.js';
import Feedback from '../models/Feedback.js';
import { upload, fileToDataUrl } from '../middleware/upload.js';
import { wrap } from '../middleware/wrap.js';

const router = Router();

router.post('/contact', wrap(async (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: 'Name, email and message are required' });
  await Contact.create({ name, email, phone, message });
  res.status(201).json({ message: 'Message sent' });
}));

router.post('/feedback', upload.single('image'), wrap(async (req, res) => {
  const { name, location, message } = req.body;
  if (!name || !message) return res.status(400).json({ message: 'Name and feedback are required' });
  await Feedback.create({ name, location, message, image: req.file ? fileToDataUrl(req.file) : undefined });
  res.status(201).json({ message: 'Feedback sent' });
}));

export default router;
