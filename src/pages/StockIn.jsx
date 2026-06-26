const StockIn = () => {
  const stocks = [
    { supplier: 'Golden Supplies', product: 'Keyboard', qty: 24, date: '2026-06-24' },
    { supplier: 'Blue Electronics', product: 'Monitor', qty: 15, date: '2026-06-24' }
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <small className="text-muted">Stock In</small>
          <h2>Incoming Stock</h2>
        </div>
        <button className="btn btn-primary"><i className="bi bi-plus-lg me-2"></i>Add Stock In</button>
      </div>

      <div className="panel-card shadow-soft p-3 mb-4">
        <div className="row g-3">
          <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Supplier Name" /></div>
          <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Product Name" /></div>
          <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Quantity" /></div>
          <div className="col-md-4"><input className="form-control form-control-sm" type="date" /></div>
          <div className="col-md-8"><input className="form-control form-control-sm" placeholder="Notes" /></div>
        </div>
      </div>

      <div className="panel-card shadow-soft p-3">
        <div className="table-responsive">
          <table className="table table-custom align-middle mb-0">
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.supplier}</td>
                  <td>{item.product}</td>
                  <td>{item.qty}</td>
                  <td>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StockIn;
