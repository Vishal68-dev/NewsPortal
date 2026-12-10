import { useState } from 'react';
import { GALLERY } from '../../constants';
import { Title } from '../common';

export default function ImageGallery() {
  const [q, setQ] = useState('');
  const list = GALLERY.filter((g) => g.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="section-bg py-4">
      <div className="container">
        <Title a="Image" b="Gallery" icon="image-fill" />
        <input className="form-control mx-auto mb-3 search-box" placeholder="Search images" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="row g-3">
          {list.map((g) => (
            <div key={g.title} className="col-sm-6 col-md-4">
              <div className="card shadow-sm h-100">
                <img src={g.image} alt={g.title} className="card-img-top gallery-img" />
                <div className="card-body p-2 text-center fw-semibold">{g.title}</div>
              </div>
            </div>
          ))}
          {!list.length && <p className="text-center text-muted">No images found.</p>}
        </div>
      </div>
    </section>
  );
}
