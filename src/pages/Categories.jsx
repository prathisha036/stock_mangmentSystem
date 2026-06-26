const Categories = () => {
  const categories = [
    { name: 'Accessories', total: 34 },
    { name: 'Electronics', total: 54 },
    { name: 'Furniture', total: 18 }
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <small className="text-muted">Category Management</small>
          <h2>Categories</h2>
        </div>
        <button className="btn btn-primary"><i className="bi bi-plus-lg me-2"></i>Add Category</button>
      </div>

      <div className="panel-card shadow-soft p-3">
        <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
          <input className="form-control form-control-sm" style={{ maxWidth: '260px' }} placeholder="Search categories" />
        </div>
        <div className="table-responsive">
          <table className="table table-custom align-middle mb-0">
            <thead>
              <tr>
                <th>Category</th>
                <th>Total Products</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {categories.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.total}</td>
                  <td>
                    <button className="btn btn-sm btn-soft me-2"><i className="bi bi-pencil"></i></button>
                    <button className="btn btn-sm btn-soft"><i className="bi bi-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Categories;
