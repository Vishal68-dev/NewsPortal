import { useState } from 'react';
import { VIDEOS, fmtDate } from '../../constants';
import { Title } from '../common';

export default function LatestVideos() {
  const [q, setQ] = useState('');
  const list = VIDEOS.filter((v) => `${v.title} ${v.category} ${v.city}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="section-bg py-4">
      <div className="container">
        <Title a="Video" b="News" icon="camera-video-fill" />
        <input className="form-control mx-auto mb-3 search-box" placeholder="Search videos" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="row g-3">
          {list.map((v) => (
            <div key={v.title} className="col-md-6">
              <div className="card shadow-sm d-flex flex-row h-100">
                <div className="video-thumb rounded-start"><i className="bi bi-play-btn-fill" /></div>
                <div className="card-body p-2">
                  <div className="fw-semibold">{v.category}</div>
                  <div className="small fw-bold mb-2">{v.title}</div>
                  <div className="d-flex justify-content-between align-items-center small">
                    <a href={v.url} target="_blank" rel="noreferrer" className="btn btn-theme btn-sm py-0">View More</a>
                    <span><i className="bi bi-buildings text-theme me-1" />City : {v.city}</span>
                  </div>
                  <div className="small text-muted mt-1"><i className="bi bi-calendar-fill text-theme me-1" />Date : {fmtDate(v.date)}</div>
                </div>
              </div>
            </div>
          ))}
          {!list.length && <p className="text-center text-muted">No videos found.</p>}
        </div>
      </div>
    </section>
  );
}
