import { Router } from 'express';
import { register, login, getMe, updateMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();
router.post('/register', upload.single('profilePic'), register('user'));
router.post('/login', login('user'));
router.get('/me', protect('user'), getMe);
router.put('/me', protect('user'), upload.single('profilePic'), updateMe);

export default router;
