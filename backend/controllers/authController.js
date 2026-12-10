import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { fileToDataUrl } from '../middleware/upload.js';
import { wrap } from '../middleware/wrap.js';

const FIELDS = ['fullName', 'email', 'phone', 'country', 'state', 'city'];
const signToken = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const register = (role) =>
  wrap(async (req, res) => {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'Full name, email and password are required' });
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    const data = { role, password };
    FIELDS.forEach((f) => { if (req.body[f] !== undefined) data[f] = req.body[f]; });
    if (req.file) data.profilePic = fileToDataUrl(req.file);
    const user = await User.create(data);
    res.status(201).json({ token: signToken(user), user: user.toSafe() });
  });

export const login = (role) =>
  wrap(async (req, res) => {
    const { email = '', password = '' } = req.body;
    const user = await User.findOne({ email: email.toLowerCase(), role });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ token: signToken(user), user: user.toSafe() });
  });

export const getMe = wrap(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

export const updateMe = wrap(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  FIELDS.forEach((f) => { if (req.body[f]) user[f] = req.body[f]; });
  if (req.body.password) user.password = req.body.password;
  if (req.file) user.profilePic = fileToDataUrl(req.file);
  await user.save();
  res.json(user.toSafe());
});
