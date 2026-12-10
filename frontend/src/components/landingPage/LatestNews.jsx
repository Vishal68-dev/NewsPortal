import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../api';
import { CATEGORIES, CITIES } from '../../constants';
import { NewsMini, Spinner, Title } from '../common';

function Sidebar({ title, icon, items, base, active }) {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-theme text-white text-center fw-bold">{title} <i className={`bi bi-${icon}`} /></div>
      <div className="list-group list-group-flush">
        {items.map((i) => (
          <Link key={i.name} to={`${base}/${i.name}`}
            className={`list-group-item list-group-item-action d-flex align-items-center gap-2 ${active === i.name ? 'active-theme' : ''}`}>
            <img src={i.image} alt="" className="side-thumb" />
            <span className="fw-bold text-theme small">{i.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function LatestNews() {
  const { category, city } = useParams();
  const [q, setQ] = useState('');
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = (search) => {
    setLoading(true);
    api.get('/news', { params: { q: search || undefined, category, city } })
      .then((r) => setNews(r.data))
      .catch(() => setNews([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { setQ(''); load(''); }, [category, city]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="section-bg py-4">
      <div className="container-fluid px-lg-4">
        <Title a={category || city || 'Latest'} b="News" icon="newspaper" />
        <form className="d-flex mx-auto mb-3 search-box" onSubmit={(e) => { e.preventDefault(); load(q); }}>
          <input className="form-control" placeholder="Search news" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn btn-theme ms-1" aria-label="Search"><i className="bi bi-search" /></button>
        </form>
        <div className="row g-3">
          <div className="col-lg-3 order-2 order-lg-1">
            <Sidebar title="News Category" icon="newspaper" items={CATEGORIES} base="/category" active={category} />
          </div>
          <div className="col-lg-6 order-1 order-lg-2">
            {loading ? <Spinner /> : news.length
              ? news.map((n) => <NewsMini key={n._id} n={n} />)
              : <p className="text-center text-muted py-4">No news found.</p>}
          </div>
          <div className="col-lg-3 order-3">
            <Sidebar title="City" icon="buildings" items={CITIES} base="/city" active={city} />
          </div>
        </div>
      </div>
    </section>
  );
}
