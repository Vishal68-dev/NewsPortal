import { useEffect, useState } from 'react';
import api from '../../api';
import { NewsCard, Spinner, Title } from '../common';

export default function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/news').then((r) => setNews(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Title a="Top" b="News" />
      {loading ? <Spinner /> : (
        <div className="row g-3">
          {news.map((n) => <div key={n._id} className="col-sm-6 col-lg-4"><NewsCard n={n} /></div>)}
          {!news.length && <p className="text-center text-muted">No approved news yet.</p>}
        </div>
      )}
    </>
  );
}
