import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../../api';
import NewsForm from '../NewsForm';

export default function EditNews() {
  const { id } = useParams();
  const nav = useNavigate();
  const [news, setNews] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => { api.get(`/news/mine/${id}`).then((r) => setNews(r.data)).catch((e) => setErr(errMsg(e))); }, [id]);

  if (err) return <p className="text-center text-danger">{err}</p>;
  return (
    <NewsForm a="Edit" b="News" button="Update News" initial={news}
      onSubmit={async (f) => { await api.put(`/news/${id}`, f); nav('/user/your-news'); }} />
  );
}
