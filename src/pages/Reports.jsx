const Reports = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <small className="text-muted">Reports</small>
          <h2>Generate Reports</h2>
        </div>
        <button className="btn btn-primary"><i className="bi bi-download me-2"></i>Export Report</button>
      </div>

      <div className="panel-card shadow-soft p-3 mb-4">
        <div className="row gy-3 gx-3 align-items-center">
          <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Search reports" /></div>
          <div className="col-md-4"><input className="form-control form-control-sm" type="date" /></div>
          <div className="col-md-4"><input className="form-control form-control-sm" type="date" /></div>
        </div>
      </div>

      <div className="row g-3">
        {['Stock In Report', 'Stock Out Report', 'Product Report', 'Category Report'].map((title) => (
          <div className="col-xl-6" key={title}>
            <div className="panel-card shadow-soft p-4">
              <h3 className="h5 mb-3">{title}</h3>
              <p className="text-muted">Filter and export your {title.toLowerCase()} in one click.</p>
              <button className="btn btn-outline-light btn-sm mt-2">Generate</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
