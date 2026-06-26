const Company = () => {
  return (
    <div className="form-panel panel-card shadow-soft p-4">
      <div className="page-header">
        <div>
          <small className="text-muted">Company Details</small>
          <h2>Business Profile</h2>
        </div>
      </div>

      <div className="row g-4 align-items-center mb-4">
        <div className="col-auto">
          <div className="rounded-4 bg-white text-dark p-3" style={{ width: '96px', height: '96px', display: 'grid', placeItems: 'center' }}>
            <i className="bi bi-building fs-2"></i>
          </div>
        </div>
        <div className="col">
          <h4>StockPro Systems</h4>
          <p className="text-muted mb-0">Premium inventory solutions for modern teams.</p>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Company Name</label>
          <input className="form-control" defaultValue="StockPro Systems" />
        </div>
        <div className="col-md-6">
          <label className="form-label">GST Number</label>
          <input className="form-control" defaultValue="GSTIN 27AAAPL1234C1Z9" />
        </div>
        <div className="col-md-6">
          <label className="form-label">Contact Number</label>
          <input className="form-control" defaultValue="+1 987 654 3210" />
        </div>
        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input className="form-control" defaultValue="contact@stockpro.com" />
        </div>
        <div className="col-md-6">
          <label className="form-label">Website</label>
          <input className="form-control" defaultValue="www.stockpro.com" />
        </div>
        <div className="col-12">
          <label className="form-label">Address</label>
          <textarea className="form-control" rows="3">2467 Commerce Parkway, Suite 450, San Francisco, CA</textarea>
        </div>
      </div>

      <div className="d-flex gap-3 justify-content-end mt-4">
        <button className="btn btn-outline-light">Cancel</button>
        <button className="btn btn-primary">Save Changes</button>
      </div>
    </div>
  );
};

export default Company;
