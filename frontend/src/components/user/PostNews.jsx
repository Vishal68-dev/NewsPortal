import { useNavigate } from 'react-router-dom';
import api from '../../api';
import NewsForm from '../NewsForm';

export default function PostNews() {
  const nav = useNavigate();
  return (
    <NewsForm a="Post" b="News" button="Post News"
      onSubmit={async (f) => { await api.post('/news', f); nav('/user/your-news'); }} />
  );
}
