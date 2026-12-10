import axios from 'axios';

/*
 * DEMO MODE
 * Agar VITE_API_URL set nahi hai, to website bina backend ke chalti hai.
 * Saara data (users, news, contact, feedback) browser ke localStorage me save hota hai.
 * Asli backend (Node + Express + MongoDB) use karne ke liye VITE_API_URL set karein.
 *
 * Demo login:
 *   Admin -> admin@newsportal.com / admin123
 *   User  -> user@newsportal.com  / user123
 */
export const isDemo = !import.meta.env.VITE_API_URL;

const DB_KEY = 'np_demo_db';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const daysAgo = (d) => new Date(Date.now() - d * 864e5).toISOString();
const PROFILE = ['fullName', 'email', 'phone', 'country', 'state', 'city'];

function seed() {
  const users = [
    { _id: 'admin1', fullName: 'Admin', email: 'admin@newsportal.com', password: 'admin123', role: 'admin', createdAt: daysAgo(30) },
    { _id: 'user1', fullName: 'Demo User', email: 'user@newsportal.com', password: 'user123', role: 'user', city: 'Lucknow', createdAt: daysAgo(30) },
  ];
  const items = [
    ['India wins T20 World Cup', 'India beat South Africa in the final in Barbados to win the T20 World Cup 2024, their first T20 title since 2007.', 'Cricket', 'Mumbai'],
    ['Chandrayaan-3 lands near Moon’s south pole', 'ISRO’s Chandrayaan-3 made India the first country to land near the lunar south pole in August 2023.', 'Technology', 'Delhi'],
    ['New Education Policy in universities', 'Universities are adopting NEP 2020 with multidisciplinary courses and four-year degree options.', 'Education', 'Lucknow'],
    ['College tech fest held in Sitapur (sample)', 'Students showcased web, IoT and robotics projects at the annual technical festival. This is sample news for the demo.', 'Education', 'Sitapur'],
    ['Startups growing in smaller cities (sample)', 'More young founders are starting businesses outside metro cities. This is sample news for the demo.', 'Business', 'Prayagraj'],
    ['Weather update for Uttar Pradesh (sample)', 'This news is waiting for admin approval. Log in as admin to approve it.', 'Lifestyle', 'Gorakhpur'],
  ];
  const news = items.map(([title, description, category, city], i) => ({
    _id: `n${i + 1}`, title, description, image: '', category, city, author: 'user1',
    status: i === items.length - 1 ? 'pending' : 'approved', createdAt: daysAgo(i + 1), updatedAt: daysAgo(i + 1),
  }));
  return { users, news, contacts: [], feedback: [] };
}

const saveDb = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));
function loadDb() {
  try {
    const db = JSON.parse(localStorage.getItem(DB_KEY));
    if (db && db.users) return db;
  } catch { /* naya data banega */ }
  const db = seed();
  saveDb(db);
  return db;
}

const fail = (status, message) => {
  const e = new Error(message);
  e.response = { status, data: { message } };
  throw e;
};
const safe = ({ password, ...u }) => u; // eslint-disable-line no-unused-vars
const sortNew = (list) => [...list].sort((x, y) => y.createdAt.localeCompare(x.createdAt));
const withAuthor = (db, n) => {
  const a = db.users.find((u) => u._id === n.author);
  return { ...n, author: a ? { _id: a._id, fullName: a.fullName, email: a.email } : null };
};
const currentUser = (db, role) => {
  const t = localStorage.getItem('token') || '';
  const id = t.startsWith('demo:') ? t.slice(5) : null;
  const u = db.users.find((x) => x._id === id && x.role === role);
  if (!u) fail(401, 'Please login first');
  return u;
};

const toDataUrl = (file) => new Promise((res, rej) => {
  if (file.size > 1024 * 1024) fail(400, 'Image must be under 1 MB');
  const r = new FileReader();
  r.onload = () => res(r.result);
  r.onerror = rej;
  r.readAsDataURL(file);
});

async function readBody(data) {
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    const out = {};
    for (const [k, v] of data.entries()) {
      if (typeof v === 'string') out[k] = v;
      else if (v && v.size) out[k] = await toDataUrl(v);
    }
    return out;
  }
  if (typeof data === 'string') {
    try { return JSON.parse(data); } catch { return {}; }
  }
  return data || {};
}

function handle(method, url, params, body) {
  const db = loadDb();
  const M = method.toUpperCase();
  const [a, b, c, d] = url.split('?')[0].replace(/^\/+|\/+$/g, '').split('/');
  const ok = (data, status = 200) => ({ status, data });
  const done = (data, status = 200) => { saveDb(db); return ok(data, status); };

  // ---- Login / Register / Profile ----
  if ((a === 'users' || a === 'admin') && b === 'login' && M === 'POST') {
    const role = a === 'admin' ? 'admin' : 'user';
    const u = db.users.find((x) => x.email === String(body.email || '').toLowerCase() && x.role === role && x.password === body.password);
    if (!u) fail(401, 'Invalid email or password');
    return ok({ token: `demo:${u._id}`, user: safe(u) });
  }
  if (a === 'users' && b === 'register' && M === 'POST') {
    if (!body.fullName || !body.email || !body.password) fail(400, 'Full name, email and password are required');
    const email = body.email.toLowerCase();
    if (db.users.some((x) => x.email === email)) fail(400, 'Email already registered');
    const u = { _id: uid(), role: 'user', password: body.password, createdAt: new Date().toISOString() };
    PROFILE.forEach((f) => { if (body[f]) u[f] = body[f]; });
    u.email = email;
    if (body.profilePic) u.profilePic = body.profilePic;
    db.users.push(u);
    return done({ token: `demo:${u._id}`, user: safe(u) }, 201);
  }
  if ((a === 'users' || a === 'admin') && b === 'me') {
    const u = currentUser(db, a === 'admin' ? 'admin' : 'user');
    if (M === 'GET') return ok(safe(u));
    if (M === 'PUT') {
      const email = body.email ? body.email.toLowerCase() : null;
      if (email && db.users.some((x) => x.email === email && x._id !== u._id)) fail(400, 'Email already registered');
      PROFILE.forEach((f) => { if (body[f]) u[f] = body[f]; });
      if (email) u.email = email;
      if (body.password) u.password = body.password;
      if (body.profilePic) u.profilePic = body.profilePic;
      return done(safe(u));
    }
  }

  // ---- Admin: posted news ----
  if (a === 'admin' && b === 'news') {
    currentUser(db, 'admin');
    if (M === 'GET' && !c) return ok(sortNew(db.news).map((n) => withAuthor(db, n)));
    const n = db.news.find((x) => x._id === c);
    if (!n) fail(404, 'News not found');
    if (M === 'PATCH') { n.status = d === 'approve' ? 'approved' : 'pending'; return done(n); }
    if (M === 'DELETE') { db.news = db.news.filter((x) => x !== n); return done({ message: 'News deleted' }); }
  }

  // ---- News ----
  if (a === 'news') {
    if (M === 'GET' && !b) {
      let list = db.news.filter((n) => n.status === 'approved');
      if (params.category) list = list.filter((n) => n.category === params.category);
      if (params.city) list = list.filter((n) => n.city === params.city);
      if (params.q) {
        const q = String(params.q).toLowerCase();
        list = list.filter((n) => `${n.title} ${n.description}`.toLowerCase().includes(q));
      }
      return ok(sortNew(list).slice(0, Math.min(Number(params.limit) || 50, 100)).map((n) => withAuthor(db, n)));
    }
    if (b === 'mine' && M === 'GET') {
      const u = currentUser(db, 'user');
      if (!c) return ok(sortNew(db.news.filter((n) => n.author === u._id)));
      const n = db.news.find((x) => x._id === c && x.author === u._id);
      if (!n) fail(404, 'News not found');
      return ok(n);
    }
    if (M === 'GET' && b) {
      const n = db.news.find((x) => x._id === b && x.status === 'approved');
      if (!n) fail(404, 'News not found');
      return ok(withAuthor(db, n));
    }
    if (M === 'POST' && !b) {
      const u = currentUser(db, 'user');
      if (!body.title || !body.description || !body.category) fail(400, 'Title, description and category are required');
      const now = new Date().toISOString();
      const n = {
        _id: uid(), title: body.title, description: body.description, image: body.image || '',
        category: body.category, city: body.city || '', author: u._id, status: 'pending', createdAt: now, updatedAt: now,
      };
      db.news.push(n);
      return done(n, 201);
    }
    if (b && (M === 'PUT' || M === 'DELETE')) {
      const u = currentUser(db, 'user');
      const n = db.news.find((x) => x._id === b && x.author === u._id);
      if (!n) fail(404, 'News not found');
      if (M === 'DELETE') { db.news = db.news.filter((x) => x !== n); return done({ message: 'News deleted' }); }
      ['title', 'description', 'image', 'category', 'city'].forEach((f) => { if (body[f] !== undefined) n[f] = body[f]; });
      n.status = 'pending';
      n.updatedAt = new Date().toISOString();
      return done(n);
    }
  }

  // ---- Contact & Feedback ----
  if (a === 'contact' && M === 'POST') {
    if (!body.name || !body.email || !body.message) fail(400, 'Name, email and message are required');
    db.contacts.push({ ...body, _id: uid(), createdAt: new Date().toISOString() });
    return done({ message: 'Message sent' }, 201);
  }
  if (a === 'feedback' && M === 'POST') {
    if (!body.name || !body.message) fail(400, 'Name and feedback are required');
    db.feedback.push({ ...body, _id: uid(), createdAt: new Date().toISOString() });
    return done({ message: 'Feedback sent' }, 201);
  }

  return fail(404, 'Route not found');
}

async function demoAdapter(config) {
  try {
    const body = await readBody(config.data);
    const { status, data } = handle(config.method || 'get', config.url || '', config.params || {}, body);
    return { data, status, statusText: 'OK', headers: {}, config, request: {} };
  } catch (e) {
    if (!e.response) {
      const message = e.name === 'QuotaExceededError'
        ? 'Browser storage is full. Please use a smaller image.'
        : e.message || 'Something went wrong';
      e.response = { status: 400, data: { message } };
    }
    e.config = config;
    throw e;
  }
}

// ---------------- API client ----------------
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`,
  ...(isDemo ? { adapter: demoAdapter } : {}),
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Session (token) expire ho jaye to logout karke login page par bhejo
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem('token')) {
      const role = localStorage.getItem('role');
      auth.clear();
      window.location.href = role === 'admin' ? '/admin/login' : '/user/login';
    }
    return Promise.reject(err);
  }
);

export const auth = {
  save(token, role) { localStorage.setItem('token', token); localStorage.setItem('role', role); },
  clear() { localStorage.removeItem('token'); localStorage.removeItem('role'); },
  role() { return localStorage.getItem('token') ? localStorage.getItem('role') : null; },
};

export const errMsg = (e) => e.response?.data?.message || 'Something went wrong. Please try again.';

export default api;
