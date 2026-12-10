import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';
import { NewsCard, Spinner, Title } from '../common';

export default function YourNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/news/mine').then((r) => setNews(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Title a="Your" b="News" />
      {loading ? <Spinner /> : (
        <div className="row g-3">
          {news.map((n) => (
            <div key={n._id} className="col-sm-6 col-lg-4">
              <NewsCard n={n} you>
                <Link to={`/user/edit-news/${n._id}`} className="btn btn-primary btn-sm me-1">Edit</Link>
                <Link to={`/user/delete-news/${n._id}`} className="btn btn-danger btn-sm">Delete</Link>
              </NewsCard>
            </div>
          ))}
          {!news.length && (
            <p className="text-center text-muted">You haven’t posted any news yet. <Link to="/user/post">Post your first news</Link></p>
          )}
        </div>
      )}
    </>
  );
}
