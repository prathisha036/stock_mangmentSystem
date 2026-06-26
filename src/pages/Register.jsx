import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 px-3">
      <div className="panel-card p-4 p-sm-5" style={{ maxWidth: '640px', width: '100%' }}>
        <div className="text-center mb-4">
          <div className="mb-3 mx-auto" style={{ width: '72px', height: '72px', borderRadius: '22px', background: 'rgba(77,171,247,0.16)', display: 'grid', placeItems: 'center' }}>
            <i className="bi bi-building fs-2 text-primary"></i>
          </div>
          <h2 className="mb-2">Create Your Account</h2>
          <p className="text-muted">Register your company to manage inventory with ease.</p>
        </div>

        <form className="form-panel row g-3">
          <div className="col-md-6">
            <label className="form-label">Company Name</label>
            <input type="text" className="form-control" placeholder="Acme Supplies" />
          </div>
          <div className="col-md-6">
            <label className="form-label">User Name</label>
            <input type="text" className="form-control" placeholder="Admin User" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="hello@company.com" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Contact Number</label>
            <input type="tel" className="form-control" placeholder="+1 234 567 890" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="Enter password" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Confirm Password</label>
            <input type="password" className="form-control" placeholder="Re-enter password" />
          </div>
          <div className="col-12 text-center mt-2">
            <button type="submit" className="btn btn-primary px-5">Sign Up</button>
          </div>
        </form>

        <div className="text-center mt-4">
          <span className="text-muted">Already have an account?</span> <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
