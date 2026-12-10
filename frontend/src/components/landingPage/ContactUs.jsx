import { useState } from 'react';
import api, { errMsg } from '../../api';
import { BRAND } from '../../constants';
import { IconInput, Msg, Title } from '../common';

const EMPTY = { name: '', email: '', phone: '', message: '' };

export default function ContactUs() {
  const [f, setF] = useState(EMPTY);
  const [msg, setMsg] = useState(null);
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/contact', f);
      setMsg({ type: 'success', text: 'Message sent. We will get back to you soon.' });
      setF(EMPTY);
    } catch (err) {
      setMsg({ type: 'danger', text: errMsg(err) });
    }
  };

  return (
    <section className="section-bg py-4">
      <div className="container">
        <Title a="Contact" b="Us" icon="person-lines-fill" />
        <div className="card shadow-sm p-4">
          <div className="row g-4">
            <form className="col-md-7" onSubmit={submit}>
              <Msg msg={msg} />
              <IconInput icon="person-fill" name="name" placeholder="Enter your name" required value={f.name} onChange={change} />
              <IconInput icon="envelope-fill" name="email" type="email" placeholder="Enter your email" required value={f.email} onChange={change} />
              <IconInput icon="telephone-fill" name="phone" type="tel" placeholder="Enter your mobile number" value={f.phone} onChange={change} />
              <IconInput icon="chat-left-text-fill" textarea name="message" placeholder="Enter your message" required value={f.message} onChange={change} />
              <button className="btn btn-theme w-100">Send message</button>
            </form>
            <div className="col-md-5">
              <div className="border p-3 h-100 small">
                <h5 className="text-decoration-underline">Contact Info</h5>
                <p className="mb-1 fw-bold text-theme"><i className="bi bi-geo-alt-fill me-1" />Office Address</p>
                <p>{BRAND.address}</p>
                <p className="mb-1 fw-bold text-theme"><i className="bi bi-telephone-fill me-1" />Call Us</p>
                <p>{BRAND.phone}</p>
                <p className="mb-1 fw-bold text-theme"><i className="bi bi-envelope-fill me-1" />Mail Us</p>
                <p>{BRAND.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
