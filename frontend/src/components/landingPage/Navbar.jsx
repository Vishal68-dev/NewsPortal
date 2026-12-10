import { Link, NavLink } from 'react-router-dom';
import { BRAND } from '../../constants';
import { auth } from '../../api';

export function Logo({ light }) {
  return (
    <span className="brand-font fs-1">
      <span className={light ? 'text-white' : 'text-dark'}>{BRAND.first}</span>{' '}
      <span className="text-theme">{BRAND.second}</span>{' '}
      <i className="bi bi-clock-fill text-theme" />
    </span>
  );
}

const Item = ({ to, icon, children }) => (
  <li className="nav-item">
    <NavLink to={to} end className="nav-link"><i className={`bi bi-${icon} me-1`} />{children}</NavLink>
  </li>
);

export default function Navbar() {
  const role = auth.role();
  return (
    <header>
      <div className="bg-theme text-white small py-1">
        <div className="container d-flex justify-content-between">
          <span><i className="bi bi-envelope-fill me-1" />{BRAND.email}</span>
          <span className="d-flex gap-2">
            <i className="bi bi-facebook" /><i className="bi bi-youtube" /><i className="bi bi-twitter-x" /><i className="bi bi-instagram" />
          </span>
        </div>
      </div>
      <div className="text-center py-3">
        <Link to="/" className="text-decoration-none"><Logo /></Link>
      </div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">
          <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle menu">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse justify-content-center" id="mainNav">
            <ul className="navbar-nav small">
              <Item to="/" icon="house-fill">Home</Item>
              <Item to="/about" icon="info-circle-fill">About Us</Item>
              <Item to="/news" icon="newspaper">News</Item>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="bi bi-images me-1" />Gallery
                </a>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/gallery">Image Gallery</Link></li>
                  <li><Link className="dropdown-item" to="/videos">Video News</Link></li>
                </ul>
              </li>
              <Item to="/contact" icon="person-lines-fill">Contact Us</Item>
              <Item to="/feedback" icon="chat-dots-fill">Feedback</Item>
              {role
                ? <Item to={`/${role}`} icon="speedometer2">Dashboard</Item>
                : <Item to="/signin" icon="box-arrow-in-right">Login</Item>}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
