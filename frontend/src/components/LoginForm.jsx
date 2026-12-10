import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { auth, errMsg } from '../api';
import { FormCard, Msg, Row } from './common';

export default function LoginForm({ role }) {
  const nav = useNavigate();
  const [f, setF] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const { data } = await api.post(role === 'admin' ? '/admin/login' : '/users/login', f);
      auth.save(data.token, role);
      nav(role === 'admin' ? '/admin' : '/user');
    } catch (err) {
      setMsg({ type: 'danger', text: errMsg(err) });
      setBusy(false);
    }
  };

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  return (
    <div className="section-bg">
      <FormCard a={role === 'admin' ? 'Admin' : 'User'} b="Login" onSubmit={submit} width={430}>
        <Msg msg={msg} />
        <Row label="E-mail">
          <input className="form-control form-control-sm" name="email" type="email" placeholder="Enter your email" required value={f.email} onChange={change} />
        </Row>
        <Row label="Password">
          <input className="form-control form-control-sm" name="password" type="password" placeholder="Enter your password" required value={f.password} onChange={change} />
        </Row>
        <div className="text-center mt-2">
          <button className="btn btn-theme px-4" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
        </div>
        {role === 'user' && (
          <p className="small text-center mt-3 mb-0">New here? <Link to="/user/register">Create an account</Link></p>
        )}
      </FormCard>
    </div>
  );
}
