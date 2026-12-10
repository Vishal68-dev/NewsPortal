import { Routes, Route, Navigate, Outlet, NavLink } from 'react-router-dom';
import './App.css';
import { auth } from './api';
import { BRAND } from './constants';

import Navbar from './components/landingPage/Navbar';
import Footer from './components/landingPage/Footer';
import Home from './components/landingPage/Home';
import AboutUs from './components/landingPage/AboutUs';
import LatestNews from './components/landingPage/LatestNews';
import NewsDetails from './components/landingPage/NewsDetails';
import LatestVideos from './components/landingPage/LatestVideos';
import ImageGallery from './components/landingPage/ImageGallery';
import ContactUs from './components/landingPage/ContactUs';
import Feedback from './components/landingPage/Feedback';
import SignIn from './components/landingPage/SignIn';
import UserSignUp from './components/landingPage/UserSignUp';

import AdminLogin from './components/admin/Login';
import AdminEditProfile from './components/admin/EditProfile';
import AdminAllNews from './components/admin/AllNews';
import AdminLogout from './components/admin/Logout';

import UserHome from './components/user/Home';
import Registration from './components/user/Registration';
import UserLogin from './components/user/Login';
import UserEditProfile from './components/user/EditProfile';
import PostNews from './components/user/PostNews';
import YourNews from './components/user/YourNews';
import EditNews from './components/user/EditNews';
import DeleteNews from './components/user/DeleteNews';
import UserLogout from './components/user/Logout';

function PublicLayout() {
  return (<><Navbar /><main><Outlet /></main><Footer /></>);
}

function Protected({ role }) {
  return auth.role() === role ? <Outlet /> : <Navigate to={`/${role}/login`} replace />;
}

const LINKS = {
  admin: [['/admin', 'Posted News'], ['/admin/profile', 'Edit Profile'], ['/admin/logout', 'Logout']],
  user: [['/user', 'All News'], ['/user/post', 'Post News'], ['/user/your-news', 'Your News'], ['/user/profile', 'Edit Profile'], ['/user/logout', 'Logout']],
};

function Dashboard({ role }) {
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-theme">
        <div className="container flex-wrap">
          <NavLink to="/" className="navbar-brand brand-font fs-3">{BRAND.first} {BRAND.second}</NavLink>
          <div className="navbar-nav flex-wrap">
            {LINKS[role].map(([to, label]) => (
              <NavLink key={to} to={to} end className="nav-link">{label}</NavLink>
            ))}
          </div>
        </div>
      </nav>
      <main className="dash-bg py-4"><div className="container"><Outlet /></div></main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/news" element={<LatestNews />} />
        <Route path="/news/:id" element={<NewsDetails />} />
        <Route path="/category/:category" element={<LatestNews />} />
        <Route path="/city/:city" element={<LatestNews />} />
        <Route path="/videos" element={<LatestVideos />} />
        <Route path="/gallery" element={<ImageGallery />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<UserSignUp />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/register" element={<Registration />} />
        <Route path="/admin/login" element={<AdminLogin />} />
      </Route>

      <Route element={<Protected role="user" />}>
        <Route element={<Dashboard role="user" />}>
          <Route path="/user" element={<UserHome />} />
          <Route path="/user/post" element={<PostNews />} />
          <Route path="/user/your-news" element={<YourNews />} />
          <Route path="/user/edit-news/:id" element={<EditNews />} />
          <Route path="/user/delete-news/:id" element={<DeleteNews />} />
          <Route path="/user/profile" element={<UserEditProfile />} />
          <Route path="/user/logout" element={<UserLogout />} />
        </Route>
      </Route>

      <Route element={<Protected role="admin" />}>
        <Route element={<Dashboard role="admin" />}>
          <Route path="/admin" element={<AdminAllNews />} />
          <Route path="/admin/profile" element={<AdminEditProfile />} />
          <Route path="/admin/logout" element={<AdminLogout />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
