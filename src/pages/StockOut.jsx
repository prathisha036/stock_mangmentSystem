const StockOut = () => {
  const records = [
    { customer: 'Campbell Office', product: 'Mouse Pad', qty: 32, date: '2026-06-24' },
    { customer: 'Vanguard LTD', product: 'Desk Lamp', qty: 9, date: '2026-06-24' }
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <small className="text-muted">Stock Out</small>
          <h2>Outgoing Stock</h2>
        </div>
        <button className="btn btn-primary"><i className="bi bi-plus-lg me-2"></i>Add Stock Out</button>
      </div>

      <div className="panel-card shadow-soft p-3 mb-4">
        <div className="row g-3">
          <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Customer Name" /></div>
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
                <th>Customer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {records.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.customer}</td>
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

export default StockOut;
