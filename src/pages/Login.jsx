import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 px-3">
      <div className="panel-card p-4 p-sm-5" style={{ maxWidth: '520px', width: '100%' }}>
        <div className="text-center mb-4">
          <div className="mb-3 mx-auto" style={{ width: '72px', height: '72px', borderRadius: '22px', background: 'rgba(77,171,247,0.16)', display: 'grid', placeItems: 'center' }}>
            <i className="bi bi-box-seam fs-2 text-primary"></i>
          </div>
          <h2 className="mb-2">Welcome Back</h2>
          <p className="text-muted">Login to access your stock management dashboard.</p>
        </div>

        <form className="form-panel">
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="hello@company.com" />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" placeholder="Enter your password" />
          </div>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="rememberMe" />
              <label className="form-check-label text-muted" htmlFor="rememberMe">Remember me</label>
            </div>
            <Link to="#" className="text-decoration-none">Forgot Password?</Link>
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>

        <div className="text-center mt-4">
          <span className="text-muted">Don&apos;t have an account?</span> <Link to="/register">Register now</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
