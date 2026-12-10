# News Portal (Bhaskar Times) – MERN Stack

B.Tech VII Semester Major Project – News Portal
React + Bootstrap (frontend), Node.js + Express (backend), MongoDB (database).

## Features
- **General Zone:** Home (slider + Top 10 headlines), News Category, Cities, Latest News (search + category/city filter), News Details, Video News, Image Gallery, Contact Us, About Us, Feedback, Footer
- **Admin Zone:** Registration (Postman API), Login, Edit Profile, Posted News table (Approve / Disapprove / Delete), Logout
- **User Zone:** Registration, Login, All News, Post News, Your News, Edit News, Delete News, Edit Profile, Logout
- User ki post ki hui news pehle **pending** rehti hai; admin approve kare tabhi website par dikhti hai.

## Folder structure
```
NewsPortal/
├── backend/   (Express API: models, routes, middleware, controllers)
└── frontend/  (React + Vite: src/components/landingPage, admin, user)
```

## 1. Local par chalana

**Zaroori:** Node.js 18+ aur ek MongoDB Atlas database (free).

### Backend
```bash
cd backend
npm install
cp .env.example .env      # Windows: copy .env.example .env
# .env me MONGO_URI, JWT_SECRET, ADMIN_SECRET bharo
npm run dev
```
API chalegi: http://localhost:5000

### Frontend
```bash
cd frontend
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:5000
npm run dev
```
Website: http://localhost:5173

## 2. Admin banana (Postman se)
```
POST  http://localhost:5000/api/admin/register
Header:  x-admin-secret: <jo .env me ADMIN_SECRET likha hai>
Body (raw JSON):
{ "fullName": "Admin", "email": "admin@gmail.com", "password": "admin123" }
```
Phir website par **Login → Admin login** se login karo.

## 3. MongoDB Atlas setup
1. https://www.mongodb.com/atlas par free cluster banao.
2. Database Access → ek user + password banao.
3. Network Access → `0.0.0.0/0` allow karo (taaki Render connect kar sake).
4. Connect → Drivers → connection string copy karo, `<password>` replace karo, aur end me `/newsportal` lagao. Yahi `MONGO_URI` hai.

## 4. GitHub par upload
```bash
cd NewsPortal
git init
git add .
git commit -m "News Portal project"
git branch -M main
git remote add origin https://github.com/<username>/NewsPortal.git
git push -u origin main
```
`.env` files `.gitignore` ki wajah se upload nahi hongi (passwords safe rahenge).

## 5. Deploy

### Backend → Render (render.com)
1. New → **Web Service** → GitHub repo select karo.
2. Root Directory: `backend`
3. Build Command: `npm install`   Start Command: `npm start`
4. Environment Variables: `MONGO_URI`, `JWT_SECRET`, `ADMIN_SECRET`, `CLIENT_URL` (abhi ke liye `*` chhod sakte ho, frontend deploy ke baad uska URL daalna)
5. Deploy ke baad URL milega, jaise `https://newsportal-api.onrender.com`

### Frontend → Vercel (vercel.com)
1. New Project → same GitHub repo import karo.
2. Root Directory: `frontend` (Framework: Vite auto detect hoga)
3. Environment Variable: `VITE_API_URL = https://newsportal-api.onrender.com` (end me `/` mat lagana)
4. Deploy.

### Last step
Render par `CLIENT_URL` me apna Vercel URL daalo (jaise `https://newsportal.vercel.app`, bina last `/` ke) aur service redeploy karo. Phir Postman se live URL par admin register karo.

> Note: Render ka free plan kuch der use na ho to so jaata hai, isliye pehli request me 30-50 second lag sakte hain.

## API summary
| Method | Route | Kaam |
|---|---|---|
| POST | /api/users/register, /api/users/login | User signup / login |
| GET/PUT | /api/users/me | User profile |
| POST | /api/admin/register (x-admin-secret), /api/admin/login | Admin |
| GET/PUT | /api/admin/me | Admin profile |
| GET | /api/admin/news | Saari posted news |
| PATCH | /api/admin/news/:id/approve, /disapprove | Approve / disapprove |
| DELETE | /api/admin/news/:id | Delete |
| GET | /api/news?q=&category=&city= | Approved news (public) |
| GET | /api/news/:id | News details |
| GET | /api/news/mine, /api/news/mine/:id | User ki apni news |
| POST/PUT/DELETE | /api/news, /api/news/:id | Post / edit / delete |
| POST | /api/contact, /api/feedback | Contact & feedback |
