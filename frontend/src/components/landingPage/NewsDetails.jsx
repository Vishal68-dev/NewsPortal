import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { errMsg } from '../../api';
import { fmtDate } from '../../constants';
import { Img, Spinner, Title } from '../common';

export default function NewsDetails() {
  const { id } = useParams();
  const [n, setN] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    setN(null);
    setErr('');
    api.get(`/news/${id}`).then((r) => setN(r.data)).catch((e) => setErr(errMsg(e)));
  }, [id]);

  return (
    <section className="section-bg py-4">
      <div className="container">
        <Title a="News" b="Details" icon="newspaper" />
        {err && <p className="text-center text-danger">{err} <Link to="/news">Back to news</Link></p>}
        {!err && !n && <Spinner />}
        {n && (
          <div className="card shadow-sm p-3 mx-auto" style={{ maxWidth: 900 }}>
            <div className="row g-3">
              <div className="col-md-4">
                <Img src={n.image} seed={n._id} alt={n.title} className="img-fluid rounded w-100" />
              </div>
              <div className="col-md-8">
                <h4>{n.title}</h4>
                <div className="mb-2">
                  <span className="badge bg-theme">{n.category}</span>
                  {n.city && <span className="badge bg-secondary ms-1">{n.city}</span>}
                </div>
                <p className="small text-muted">By {n.author?.fullName || 'Unknown'} on {fmtDate(n.createdAt)}</p>
                <p style={{ whiteSpace: 'pre-line' }}>{n.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
