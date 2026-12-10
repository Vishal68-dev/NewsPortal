import { useEffect, useState } from 'react';
import api, { errMsg } from '../../api';
import { Img, Msg, Spinner } from '../common';

export default function AllNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get('/admin/news')
      .then((r) => setNews(r.data))
      .catch((e) => setMsg({ type: 'danger', text: errMsg(e) }))
      .finally(() => setLoading(false));
  }, []);

  const setStatus = async (id, approve) => {
    try {
      const { data } = await api.patch(`/admin/news/${id}/${approve ? 'approve' : 'disapprove'}`);
      setNews((list) => list.map((n) => (n._id === id ? { ...n, status: data.status } : n)));
      setMsg({ type: 'success', text: approve ? 'News approved.' : 'News moved back to pending.' });
    } catch (e) {
      setMsg({ type: 'danger', text: errMsg(e) });
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this news permanently?')) return;
    try {
      await api.delete(`/admin/news/${id}`);
      setNews((list) => list.filter((n) => n._id !== id));
      setMsg({ type: 'success', text: 'News deleted.' });
    } catch (e) {
      setMsg({ type: 'danger', text: errMsg(e) });
    }
  };

  const pending = news.filter((n) => n.status === 'pending').length;
  const shown = filter === 'all' ? news : news.filter((n) => n.status === filter);

  return (
    <div className="card shadow p-3">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <h5 className="mb-0">Posted <span className="text-theme">News List</span></h5>
        <div className="btn-group btn-group-sm">
          {[['all', `All (${news.length})`], ['pending', `Pending (${pending})`], ['approved', `Approved (${news.length - pending})`]].map(([k, label]) => (
            <button key={k} className={`btn ${filter === k ? 'btn-theme' : 'btn-outline-secondary'}`} onClick={() => setFilter(k)}>{label}</button>
          ))}
        </div>
      </div>
      <Msg msg={msg} />
      {loading ? <Spinner /> : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle small mb-0">
            <thead className="table-dark">
              <tr><th>#</th><th>Title</th><th>Description</th><th>Image</th><th>Category</th><th>Posted By</th><th>Status</th><th className="text-center">Actions</th></tr>
            </thead>
            <tbody>
              {shown.map((n, i) => (
                <tr key={n._id}>
                  <td>{i + 1}</td>
                  <td>{n.title}</td>
                  <td style={{ minWidth: 200 }}>{n.description.length > 90 ? `${n.description.slice(0, 90)}…` : n.description}</td>
                  <td><Img src={n.image} seed={n._id} alt={n.title} className="table-thumb" /></td>
                  <td>{n.category}</td>
                  <td>{n.author?.fullName || 'Deleted user'}</td>
                  <td>
                    <span className={`badge ${n.status === 'approved' ? 'bg-success' : 'bg-warning text-dark'}`}>{n.status}</span>
                  </td>
                  <td className="text-center text-nowrap">
                    {n.status === 'pending'
                      ? <button className="btn btn-success btn-sm me-1" onClick={() => setStatus(n._id, true)}>Approve</button>
                      : <button className="btn btn-warning btn-sm me-1" onClick={() => setStatus(n._id, false)}>Disapprove</button>}
                    <button className="btn btn-danger btn-sm" onClick={() => remove(n._id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {!shown.length && <tr><td colSpan="8" className="text-center text-muted py-3">No news here.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
