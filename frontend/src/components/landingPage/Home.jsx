import { useEffect, useState } from 'react';
import api from '../../api';
import Slider from './Slider';
import NewsCategory from './NewsCategory';
import City from './City';

export default function Home() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    api.get('/news', { params: { limit: 10 } }).then((r) => setNews(r.data)).catch(() => {});
  }, []);

  return (
    <>
      <Slider news={news} />
      <NewsCategory />
      <City />
    </>
  );
}
