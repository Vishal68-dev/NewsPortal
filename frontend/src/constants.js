// Brand details yahan se change karein
export const BRAND = {
  first: 'Bhaskar',
  second: 'Times',
  email: 'contact@bhaskartimes.in',
  phone: '+91 00000 00000',
  address: 'Vikas Nagar, Lucknow, Uttar Pradesh',
};

export const fallbackImg = (seed = 'news') => `https://picsum.photos/seed/${seed}/600/400`;
const img = (seed) => `https://picsum.photos/seed/${seed}/400/260`;

export const CATEGORIES = ['Cricket', 'Politics', 'Sports', 'Technology', 'Business', 'Education', 'Entertainment', 'Lifestyle']
  .map((name) => ({ name, image: img(name.toLowerCase()) }));

export const CITIES = ['Lucknow', 'Sitapur', 'Gorakhpur', 'Prayagraj', 'Mumbai', 'Delhi', 'Punjab', 'Rohtak']
  .map((name) => ({ name, image: img(`city-${name.toLowerCase()}`) }));

// Apne YouTube video links yahan daalein
export const VIDEOS = [
  { title: 'How should our education system be?', category: 'Education', city: 'Lucknow', date: '2026-09-27', url: 'https://www.youtube.com/results?search_query=education+system+india' },
  { title: 'National news bulletin', category: 'National News', city: 'Delhi', date: '2026-09-10', url: 'https://www.youtube.com/results?search_query=national+news+hindi' },
  { title: 'World news roundup', category: 'International News', city: 'World', date: '2026-09-08', url: 'https://www.youtube.com/results?search_query=world+news' },
  { title: 'Student loans and new education policy', category: 'Education', city: 'Lucknow', date: '2026-09-05', url: 'https://www.youtube.com/results?search_query=new+education+policy' },
];

export const GALLERY = ['Mass Media', 'Nature Beauty', 'Village Life', 'City Lights', 'Festivals', 'Sports Day']
  .map((title) => ({ title, image: `https://picsum.photos/seed/gallery-${title.replace(/\s/g, '')}/600/400` }));

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
