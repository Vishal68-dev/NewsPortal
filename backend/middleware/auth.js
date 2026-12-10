import jwt from 'jsonwebtoken';

// protect('user') ya protect('admin') - sirf us role ko allow karta hai
export const protect = (role) => (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Please login first' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (role && decoded.role !== role) return res.status(403).json({ message: 'Access denied' });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Session expired, please login again' });
  }
};
