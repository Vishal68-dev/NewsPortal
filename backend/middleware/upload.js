import multer from 'multer';

// Image ko MongoDB me base64 string ki tarah save karte hain,
// isliye deploy (Render etc.) par bhi images delete nahi hongi.
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1024 * 1024 }, // 1 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) return cb(null, true);
    const err = new Error('Only image files are allowed');
    err.status = 400;
    cb(err);
  },
});

export const fileToDataUrl = (file) => `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
