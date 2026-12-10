import { Link } from 'react-router-dom';
import { Title } from '../common';

export default function SignIn() {
  return (
    <section className="section-bg py-5">
      <div className="container">
        <Title a="Sign" b="In" icon="box-arrow-in-right" />
        <div className="row g-4 justify-content-center">
          <div className="col-sm-6 col-md-4">
            <div className="card shadow-sm p-4 text-center h-100">
              <i className="bi bi-person-circle fs-1 text-theme" />
              <h5 className="mt-2">User</h5>
              <p className="small text-muted">Post, edit and manage your news.</p>
              <Link to="/user/login" className="btn btn-theme mb-2">User login</Link>
              <Link to="/signup" className="small">Create an account</Link>
            </div>
          </div>
          <div className="col-sm-6 col-md-4">
            <div className="card shadow-sm p-4 text-center h-100">
              <i className="bi bi-shield-lock-fill fs-1 text-theme" />
              <h5 className="mt-2">Admin</h5>
              <p className="small text-muted">Review and approve posted news.</p>
              <Link to="/admin/login" className="btn btn-theme">Admin login</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
