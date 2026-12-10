import { Link } from 'react-router-dom';
import { fallbackImg, fmtDate } from '../constants';

export const Title = ({ a, b, icon }) => (
  <h3 className="text-center fw-light mb-3">
    {a} <span className="text-theme fw-bold">{b}</span>
    {icon && <i className={`bi bi-${icon} ms-2 text-theme`} />}
  </h3>
);

export const Msg = ({ msg }) => (msg ? <div className={`alert alert-${msg.type} py-2 small`}>{msg.text}</div> : null);

export const Spinner = () => (
  <div className="text-center py-4"><div className="spinner-border text-danger" role="status" /></div>
);

export const IconInput = ({ icon, textarea, ...props }) => (
  <div className="input-group mb-2">
    <span className="input-group-text bg-theme text-white border-0"><i className={`bi bi-${icon}`} /></span>
    {textarea ? <textarea className="form-control" rows="5" {...props} /> : <input className="form-control" {...props} />}
  </div>
);

export const FormCard = ({ a, b, children, onSubmit, width = 540 }) => (
  <div className="d-flex justify-content-center py-4 px-2">
    <form onSubmit={onSubmit} className="card shadow p-4 w-100" style={{ maxWidth: width }}>
      <h4 className="mb-3">{a} <span className="text-theme">{b}</span></h4>
      {children}
    </form>
  </div>
);

export const Row = ({ label, children }) => (
  <div className="row mb-2 align-items-center">
    <label className="col-sm-4 col-form-label small">{label}</label>
    <div className="col-sm-8">{children}</div>
  </div>
);

// Image agar load na ho to placeholder dikhata hai
export const Img = ({ src, seed, alt = '', ...props }) => (
  <img
    src={src || fallbackImg(seed)}
    alt={alt}
    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackImg(seed); }}
    {...props}
  />
);

export function NewsMini({ n }) {
  return (
    <div className="card mb-2 shadow-sm">
      <div className="row g-0">
        <div className="col-4">
          <Img src={n.image} seed={n._id} alt={n.title} className="mini-img rounded-start" />
        </div>
        <div className="col-8">
          <div className="card-body p-2">
            <h6 className="card-title mb-1 clamp-2">{n.title}</h6>
            <p className="small text-muted mb-1 clamp-2">{n.description}</p>
            <div className="d-flex flex-wrap gap-2 align-items-center small">
              <Link to={`/news/${n._id}`} className="btn btn-theme btn-sm py-0">View More <i className="bi bi-eye" /></Link>
              <span className="text-theme">{n.category}</span>
              {n.city && <span className="text-muted">{n.city}</span>}
            </div>
            <div className="small text-muted mt-1"><i className="bi bi-calendar-fill text-theme me-1" />Date : {fmtDate(n.createdAt)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewsCard({ n, you, children }) {
  const desc = n.description.length > 120 ? `${n.description.slice(0, 120)}…` : n.description;
  return (
    <div className="card h-100 shadow-sm">
      <Img src={n.image} seed={n._id} alt={n.title} className="card-img-top card-img" />
      <div className="card-body d-flex flex-column">
        <h6 className="text-theme">{n.title}</h6>
        <p className="small mb-2">{desc}</p>
        <div>
          <span className="badge bg-secondary">{n.category}</span>
          {you && (
            <span className={`badge ms-1 ${n.status === 'approved' ? 'bg-success' : 'bg-warning text-dark'}`}>
              {n.status === 'approved' ? 'Approved' : 'Pending approval'}
            </span>
          )}
        </div>
        <div className="small mt-2">Posted by: <b>{you ? 'You' : n.author?.fullName || 'Unknown'}</b></div>
        <div className="small">Posted on: <b>{fmtDate(n.createdAt)}</b></div>
        {children && <div className="mt-auto pt-2 text-end">{children}</div>}
      </div>
    </div>
  );
}
