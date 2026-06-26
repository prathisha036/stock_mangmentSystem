const Dashboard = () => {
  const stats = [
    { label: 'Total Products', value: 254, icon: 'bi-box-seam', badge: '+12%' },
    { label: 'Total Categories', value: 18, icon: 'bi-tags', badge: '+4%' },
    { label: 'Stock In Today', value: 68, icon: 'bi-arrow-down-square', badge: '+8%' },
    { label: 'Stock Out Today', value: 41, icon: 'bi-arrow-up-square', badge: '-2%' },
    { label: 'Available Stock', value: 1_420, icon: 'bi-stack', badge: '+14%' },
    { label: 'Low Stock Alerts', value: 7, icon: 'bi-exclamation-triangle', badge: 'Critical' }
  ];

  const activities = [
    { time: '09:40 AM', action: 'Stock added for SKU-1045', status: 'success' },
    { time: '10:10 AM', action: 'Category updated: Office Essentials', status: 'info' },
    { time: '11:05 AM', action: 'Stock out recorded for SKU-1012', status: 'warning' },
    { time: '12:30 PM', action: 'Product removed: Wireless Mouse', status: 'danger' }
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <small className="text-muted">Dashboard</small>
          <h2>Inventory Overview</h2>
        </div>
        <div className="actions-row">
          <button className="btn btn-primary btn-soft"><i className="bi bi-plus-lg me-2"></i>New Product</button>
          <button className="btn btn-soft"><i className="bi bi-download me-2"></i>Export</button>
        </div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {stats.map((item) => (
          <div key={item.label} className="stats-card shadow-soft">
            <div>
              <div className="label">{item.label}</div>
              <div className="value">{item.value}</div>
            </div>
            <div className="text-end">
              <span className={`badge bg-white text-dark`}>{item.badge}</span>
              <div className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center mt-3" style={{ width: '50px', height: '50px' }}>
                <i className={`bi ${item.icon}`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-panel mt-4">
        <div className="panel-card shadow-soft">
          <div className="card-header-sm">
            <h3>Stock Summary</h3>
            <div className="text-muted">Last 30 days</div>
          </div>
          <div className="chart-placeholder">Chart preview area</div>
        </div>
        <div className="panel-card shadow-soft">
          <div className="card-header-sm">
            <h3>Quick Actions</h3>
          </div>
          <div className="actions-row flex-column">
            <button className="btn btn-primary w-100 mb-3"><i className="bi bi-box-seam me-2"></i>Add Product</button>
            <button className="btn btn-outline-light w-100 mb-3"><i className="bi bi-tags me-2"></i>Add Category</button>
            <button className="btn btn-outline-light w-100 mb-3"><i className="bi bi-arrow-down-square me-2"></i>Stock In</button>
            <button className="btn btn-outline-light w-100"><i className="bi bi-arrow-up-square me-2"></i>Stock Out</button>
          </div>
        </div>
      </div>

      <div className="panel-card shadow-soft mt-4">
        <div className="card-header-sm">
          <h3>Recent Activities</h3>
          <button className="btn btn-soft btn-sm">View all</button>
        </div>
        <div className="table-responsive">
          <table className="table table-custom align-middle mb-0">
            <thead>
              <tr>
                <th>Time</th>
                <th>Activity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((item) => (
                <tr key={item.time}>
                  <td>{item.time}</td>
                  <td>{item.action}</td>
                  <td><span className={`badge bg-${item.status}`}>{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
