import { Link } from 'react-router-dom';
import { BRAND } from '../../constants';
import { Logo } from './Navbar';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-4 pb-2">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-4">
            <Link to="/" className="text-decoration-none"><Logo light /></Link>
            <div className="mt-3 d-flex flex-column gap-2 small">
              <span><i className="bi bi-google-play me-2" />GOOGLE PLAY</span>
              <span><i className="bi bi-apple me-2" />APP STORE</span>
            </div>
          </div>
          <div className="col-md-4 small">
            <p>{BRAND.first} {BRAND.second} creates and publishes online news and information that informs, educates and helps readers make better decisions.</p>
            <p className="mb-2"><i className="bi bi-geo-alt-fill me-1" />{BRAND.address}</p>
            <div className="d-flex gap-3 fs-5">
              <i className="bi bi-facebook" /><i className="bi bi-twitter-x" /><i className="bi bi-youtube" /><i className="bi bi-pinterest" /><i className="bi bi-instagram" />
            </div>
          </div>
          <div className="col-md-4">
            <iframe
              title="Office location"
              className="map-frame"
              loading="lazy"
              src="https://maps.google.com/maps?q=Vikas%20Nagar%20Lucknow&output=embed"
            />
          </div>
        </div>
        <hr className="border-secondary" />
        <p className="text-center small mb-0">© {new Date().getFullYear()} {BRAND.first} {BRAND.second}. All rights reserved.</p>
      </div>
    </footer>
  );
}
