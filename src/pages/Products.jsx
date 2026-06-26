const Products = () => {
  const products = [
    { name: 'Wireless Mouse', sku: 'SKU-1012', category: 'Accessories', qty: 72, price: '$32', status: 'Available' },
    { name: 'Office Chair', sku: 'SKU-1045', category: 'Furniture', qty: 18, price: '$115', status: 'Low stock' },
    { name: 'Laptop Stand', sku: 'SKU-1084', category: 'Accessories', qty: 130, price: '$28', status: 'Available' }
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <small className="text-muted">Product Management</small>
          <h2>Products</h2>
        </div>
        <button className="btn btn-primary"><i className="bi bi-plus-lg me-2"></i>Add Product</button>
      </div>

      <div className="panel-card shadow-soft p-3 mb-4">
        <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
          <input className="form-control form-control-sm" style={{ maxWidth: '260px' }} placeholder="Search products" />
          <button className="btn btn-outline-light btn-sm">Filter</button>
        </div>
        <div className="table-responsive">
          <table className="table table-custom align-middle mb-0">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.sku}>
                  <td>{item.name}</td>
                  <td>{item.sku}</td>
                  <td>{item.category}</td>
                  <td>{item.qty}</td>
                  <td>{item.price}</td>
                  <td><span className={`badge bg-${item.status === 'Low stock' ? 'warning text-dark' : 'success'}`}>{item.status}</span></td>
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

export default Products;
