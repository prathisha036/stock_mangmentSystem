const Profile = () => {
  return (
    <div className="form-panel panel-card shadow-soft p-4">
      <div className="page-header">
        <div>
          <small className="text-muted">Admin Profile</small>
          <h2>Profile Details</h2>
        </div>
      </div>

      <div className="card-profile">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="avatar-large">
            <i className="bi bi-person-fill"></i>
          </div>
          <div>
            <h4 className="mb-1">Avery Morgan</h4>
            <p className="text-muted mb-0">Inventory Administrator</p>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input className="form-control" defaultValue="Avery Morgan" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input className="form-control" defaultValue="avery@stockpro.com" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Contact Number</label>
            <input className="form-control" defaultValue="+1 987 654 3210" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Company Name</label>
            <input className="form-control" defaultValue="StockPro Systems" />
          </div>
          <div className="col-12">
            <label className="form-label">Address</label>
            <textarea className="form-control" rows="3">2467 Commerce Parkway, Suite 450</textarea>
          </div>
        </div>

        <div className="d-flex gap-3 justify-content-end mt-4">
          <button className="btn btn-outline-light">Cancel</button>
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
