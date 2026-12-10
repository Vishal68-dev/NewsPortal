import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../../api';
import { Msg, Spinner } from '../common';

// Selected news ko delete karta hai (confirm ke baad)
export default function DeleteNews() {
  const { id } = useParams();
  const nav = useNavigate();
  const [news, setNews] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get(`/news/mine/${id}`).then((r) => setNews(r.data)).catch((e) => setMsg({ type: 'danger', text: errMsg(e) }));
  }, [id]);

  const del = async () => {
    try {
      await api.delete(`/news/${id}`);
      nav('/user/your-news');
    } catch (e) {
      setMsg({ type: 'danger', text: errMsg(e) });
    }
  };

  return (
    <div className="card shadow p-4 mx-auto text-center" style={{ maxWidth: 480 }}>
      <h5>Delete <span className="text-theme">News</span></h5>
      <Msg msg={msg} />
      {!news && !msg && <Spinner />}
      {news && (
        <>
          <p className="mb-1">Delete this news permanently?</p>
          <p className="fw-bold">“{news.title}”</p>
          <div>
            <button className="btn btn-danger me-2" onClick={del}>Delete</button>
            <Link to="/user/your-news" className="btn btn-outline-secondary">Cancel</Link>
          </div>
        </>
      )}
    </div>
  );
}
