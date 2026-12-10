import { useState } from 'react';
import api, { errMsg } from '../../api';
import { IconInput, Msg, Title } from '../common';

export default function Feedback() {
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      await api.post('/feedback', new FormData(form));
      setMsg({ type: 'success', text: 'Thank you! Your feedback has been sent.' });
      form.reset();
    } catch (err) {
      setMsg({ type: 'danger', text: errMsg(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="section-bg py-4">
      <div className="container">
        <Title a="Your Valuable" b="Feedback" icon="chat-dots-fill" />
        <p className="text-center small text-muted">We read every piece of feedback.</p>
        <div className="card shadow-sm p-4">
          <div className="row g-4">
            <div className="col-md-5">
              <img src="https://picsum.photos/seed/feedback-writing/600/500" alt="Writing feedback" className="img-fluid rounded" />
            </div>
            <form className="col-md-7" onSubmit={submit}>
              <h5>Add Your Feedback</h5>
              <Msg msg={msg} />
              <IconInput icon="person-fill" name="name" placeholder="Enter your name" required />
              <IconInput icon="file-earmark-image" name="image" type="file" accept="image/*" />
              <IconInput icon="geo-alt-fill" name="location" placeholder="Enter your location" />
              <IconInput icon="chat-fill" textarea name="message" placeholder="Your valuable feedback" required />
              <button className="btn btn-theme w-100" disabled={busy}>{busy ? 'Sending…' : 'Send feedback'}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
