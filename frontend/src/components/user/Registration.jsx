import { Link, useNavigate } from 'react-router-dom';
import api, { auth } from '../../api';
import ProfileForm from '../ProfileForm';

export default function Registration() {
  const nav = useNavigate();
  return (
    <div className="section-bg pb-3">
      <ProfileForm
        a="Registration" b="Form" button="Register" requirePassword
        onSubmit={async (fd) => {
          const { data } = await api.post('/users/register', fd);
          auth.save(data.token, 'user');
          nav('/user');
        }}
      />
      <p className="text-center small mb-0">Already have an account? <Link to="/user/login">Log in</Link></p>
    </div>
  );
}
