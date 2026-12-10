import { Link } from 'react-router-dom';
import { CITIES } from '../../constants';
import { Title } from '../common';

export default function City() {
  return (
    <section className="section-bg py-4">
      <div className="container">
        <Title a="" b="Cities" icon="buildings" />
        <div className="row g-3 justify-content-center">
          {CITIES.map((c) => (
            <div key={c.name} className="col-6 col-md-3 col-lg-2">
              <Link to={`/city/${c.name}`} className="card tile text-decoration-none h-100">
                <img src={c.image} className="card-img-top tile-img" alt={c.name} />
                <div className="card-body p-2 text-center fw-bold text-theme small">{c.name}</div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
