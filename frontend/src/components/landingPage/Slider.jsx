import { Link } from 'react-router-dom';
import { Img, NewsMini, Title } from '../common';

export default function Slider({ news }) {
  const slides = news.slice(0, 5);
  return (
    <div className="container my-3">
      <div className="row g-3">
        <div className="col-lg-7">
          {slides.length ? (
            <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
              <div className="carousel-inner rounded">
                {slides.map((n, i) => (
                  <div key={n._id} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
                    <Link to={`/news/${n._id}`}>
                      <Img src={n.image} seed={n._id} alt={n.title} className="d-block w-100 hero-img" />
                    </Link>
                    <div className="carousel-caption caption-bg">
                      <h5 className="mb-1">{n.title}</h5>
                      <p className="d-none d-md-block small mb-0 clamp-2">{n.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" />
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" />
              </button>
            </div>
          ) : (
            <div className="hero-empty text-muted">No approved news yet. Post news from the user zone and approve it as admin.</div>
          )}
        </div>
        <div className="col-lg-5">
          <Title a="Top 10 News" b="Headline" icon="newspaper" />
          <div className="headline-box">
            {news.map((n) => <NewsMini key={n._id} n={n} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
