import { Link } from 'react-router-dom';

const TopNavbar = ({ onToggle }) => {
  return (
    <header className="top-navbar">
      <button type="button" className="btn btn-sm burger-btn" onClick={onToggle}>
        <i className="bi bi-list"></i>
      </button>
      <div className="nav-actions">
        <div className="d-none d-md-flex align-items-center gap-3">
          <button className="btn btn-soft"><i className="bi bi-bell me-2"></i>Alerts</button>
          <button className="btn btn-soft"><i className="bi bi-calendar-event me-2"></i>Calendar</button>
        </div>
        <Link to="/profile" className="profile-btn">
          <i className="bi bi-person-circle fs-5 me-2"></i>
          Admin Profile
        </Link>
      </div>
    </header>
  );
};

export default TopNavbar;
