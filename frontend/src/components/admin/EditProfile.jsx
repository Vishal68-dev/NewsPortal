import { useEffect, useState } from 'react';
import api from '../../api';
import ProfileForm from '../ProfileForm';

export default function EditProfile() {
  const [me, setMe] = useState(null);

  useEffect(() => { api.get('/admin/me').then((r) => setMe(r.data)).catch(() => {}); }, []);

  return (
    <ProfileForm
      a="Admin Edit" b="Profile" button="Update Profile" initial={me}
      onSubmit={async (fd) => { const { data } = await api.put('/admin/me', fd); setMe(data); return 'Profile updated.'; }}
    />
  );
}
