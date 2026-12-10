import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../../api';

// Session (token) delete karke login page par redirect
export default function Logout() {
  const nav = useNavigate();
  useEffect(() => { auth.clear(); nav('/admin/login', { replace: true }); }, [nav]);
  return null;
}
