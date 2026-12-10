import { useEffect, useState } from 'react';
import { errMsg } from '../api';
import { FormCard, Msg, Row } from './common';

const FIELDS = [
  ['fullName', 'Full Name', 'text', 'Enter your full name', true],
  ['email', 'E-mail', 'email', 'Enter your email', true],
  ['phone', 'Phone', 'tel', 'Enter your phone number'],
  ['country', 'Country', 'text', 'Enter your country'],
  ['state', 'State', 'text', 'Enter your state'],
  ['city', 'City', 'text', 'Enter your city'],
];
const EMPTY = { fullName: '', email: '', phone: '', country: '', state: '', city: '', password: '' };

// Registration aur Edit Profile dono me use hota hai
export default function ProfileForm({ a, b, button, initial, onSubmit, requirePassword }) {
  const [data, setData] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (initial) setData((d) => ({ ...d, ...Object.fromEntries(FIELDS.map(([k]) => [k, initial[k] || ''])) }));
  }, [initial]);

  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => { if (v) fd.append(k, v); });
    if (file) fd.append('profilePic', file);
    try {
      const text = await onSubmit(fd);
      if (text) setMsg({ type: 'success', text });
      setData((d) => ({ ...d, password: '' }));
    } catch (err) {
      setMsg({ type: 'danger', text: errMsg(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <FormCard a={a} b={b} onSubmit={submit}>
      <Msg msg={msg} />
      {initial?.profilePic && (
        <div className="text-center mb-3">
          <img src={initial.profilePic} alt="Profile" className="rounded-circle" width="80" height="80" style={{ objectFit: 'cover' }} />
        </div>
      )}
      {FIELDS.slice(0, 3).map(([name, label, type, ph, req]) => (
        <Row key={name} label={label}>
          <input className="form-control form-control-sm" name={name} type={type} placeholder={ph} required={req} value={data[name]} onChange={change} />
        </Row>
      ))}
      <Row label="Profile Pic">
        <input className="form-control form-control-sm" type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
        <div className="form-text">Max 1 MB</div>
      </Row>
      {FIELDS.slice(3).map(([name, label, type, ph]) => (
        <Row key={name} label={label}>
          <input className="form-control form-control-sm" name={name} type={type} placeholder={ph} value={data[name]} onChange={change} />
        </Row>
      ))}
      <Row label="Password">
        <input
          className="form-control form-control-sm" name="password" type="password" minLength={6}
          placeholder={requirePassword ? 'Create a password' : 'Leave blank to keep current password'}
          required={requirePassword} value={data.password} onChange={change}
        />
      </Row>
      <div className="text-center mt-2">
        <button className="btn btn-theme px-4" disabled={busy}>{busy ? 'Please wait…' : button}</button>
      </div>
    </FormCard>
  );
}
