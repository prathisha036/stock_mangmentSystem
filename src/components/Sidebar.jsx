import { NavLink } from 'react-router-dom';

const links = [
  { path: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
  { path: '/products', icon: 'bi-box-seam', label: 'Product Management' },
  { path: '/categories', icon: 'bi-tags', label: 'Category Management' },
  { path: '/stock-in', icon: 'bi-arrow-down-square', label: 'Stock In' },
  { path: '/stock-out', icon: 'bi-arrow-up-square', label: 'Stock Out' },
  { path: '/reports', icon: 'bi-file-earmark-bar-graph', label: 'Reports' },
  { path: '/settings', icon: 'bi-gear', label: 'Settings' },
  { path: '/company', icon: 'bi-building', label: 'Others' }
];

const Sidebar = ({ open, onClose }) => {
  return (
    <aside className={`sidebar${open ? ' open' : ''}${open ? '' : ' closed'}`}>
      <div className="brand">
        <div className="logo-mark bg-primary rounded-3 d-flex align-items-center justify-content-center">
          <i className="bi bi-box-seam fs-4"></i>
        </div>
        <div>
          <strong>StockPro</strong>
          <div className="text-muted" style={{ fontSize: '0.82rem' }}>Inventory Admin</div>
        </div>
      </div>
      <nav className="menu">
        {links.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => isActive ? 'active' : ''} onClick={onClose}>
            <i className={`bi ${item.icon} fs-5`}></i>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="footer">
        <div className="d-flex gap-2 align-items-center mb-2">
          <div className="rounded-circle bg-primary p-2"><i className="bi bi-shield-lock"></i></div>
          <div>
            <div className="fw-semibold">Secure Access</div>
            <div className="small text-muted">2-step verification</div>
          </div>
        </div>
        <small>Premium stock control with better visibility.</small>
      </div>
    </aside>
  );
};

export default Sidebar;
