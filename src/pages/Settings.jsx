const Settings = () => {
  return (
    <div className="panel-card shadow-soft p-4 form-panel">
      <div className="page-header">
        <div>
          <small className="text-muted">Settings</small>
          <h2>Application Settings</h2>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Notification Email</label>
          <input className="form-control" defaultValue="notifications@stockpro.com" />
        </div>
        <div className="col-md-6">
          <label className="form-label">Timezone</label>
          <select className="form-select">
            <option>GMT-7 Pacific Time</option>
            <option>GMT-5 Eastern Time</option>
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label">Language</label>
          <select className="form-select">
            <option>English</option>
            <option>Spanish</option>
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label">Theme Mode</label>
          <select className="form-select">
            <option>Dark</option>
            <option>Light</option>
          </select>
        </div>
      </div>

      <div className="d-flex gap-3 justify-content-end mt-4">
        <button className="btn btn-outline-light">Cancel</button>
        <button className="btn btn-primary">Update Settings</button>
      </div>
    </div>
  );
};

export default Settings;
