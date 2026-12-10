import { useEffect, useState } from 'react';
import { errMsg } from '../api';
import { CATEGORIES, CITIES } from '../constants';
import { FormCard, Msg, Row } from './common';

// Post News aur Edit News dono me use hota hai
export default function NewsForm({ a, b, button, initial, onSubmit }) {
  const [f, setF] = useState({ title: '', description: '', image: '', category: '', city: '' });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (initial) {
      setF({ title: initial.title, description: initial.description, image: initial.image || '', category: initial.category, city: initial.city || '' });
    }
  }, [initial]);

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await onSubmit(f);
    } catch (err) {
      setMsg({ type: 'danger', text: errMsg(err) });
      setBusy(false);
    }
  };

  return (
    <FormCard a={a} b={b} onSubmit={submit}>
      <Msg msg={msg} />
      <Row label="Title">
        <input className="form-control form-control-sm" name="title" placeholder="Enter news title" required value={f.title} onChange={change} />
      </Row>
      <Row label="Description">
        <textarea className="form-control form-control-sm" name="description" rows="5" placeholder="Enter news description" required value={f.description} onChange={change} />
      </Row>
      <Row label="Image Link">
        <input className="form-control form-control-sm" name="image" type="url" placeholder="Enter image URL" value={f.image} onChange={change} />
      </Row>
      {f.image && <div className="text-center mb-2"><img src={f.image} alt="Preview" style={{ maxHeight: 120 }} className="rounded" /></div>}
      <Row label="Category">
        <select className="form-select form-select-sm" name="category" required value={f.category} onChange={change}>
          <option value="">Select a category</option>
          {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
      </Row>
      <Row label="City">
        <select className="form-select form-select-sm" name="city" value={f.city} onChange={change}>
          <option value="">Select a city (optional)</option>
          {CITIES.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
      </Row>
      <p className="small text-muted mb-2">News will be visible to everyone after admin approval.</p>
      <div className="text-center">
        <button className="btn btn-theme px-4" disabled={busy}>{busy ? 'Please wait…' : button}</button>
      </div>
    </FormCard>
  );
}
