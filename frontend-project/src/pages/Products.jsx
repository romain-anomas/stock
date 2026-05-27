import { useEffect, useState } from 'react';
import { Boxes, CheckCircle2, CircleDollarSign, PackagePlus, ShieldAlert, Truck } from 'lucide-react';
import API from '../utils/api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [form, setForm] = useState({
    productCode: '',
    productName: '',
    category: '',
    quantityInStock: '',
    unitPrice: '',
    supplierName: '',
    dateReceived: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const payload = {
        ...form,
        quantityInStock: Number(form.quantityInStock),
        unitPrice: Number(form.unitPrice),
      };

      await API.post('/products', payload);
      setMessage({ type: 'success', text: 'Product added successfully.' });
      fetchProducts();

      setForm({
        productCode: '',
        productName: '',
        category: '',
        quantityInStock: '',
        unitPrice: '',
        supplierName: '',
        dateReceived: new Date().toISOString().split('T')[0],
      });
    } catch (err) {
      console.error('Add Product Error:', err.response?.data || err.message);
      setMessage({
        type: 'error',
        text: err.response?.data || 'Failed to add product. Check console for details.',
      });
    } finally {
      setLoading(false);
    }
  };

  const totalStock = products.reduce((sum, product) => sum + Number(product.quantityInStock || 0), 0);
  const inventoryValue = products.reduce(
    (sum, product) => sum + Number(product.quantityInStock || 0) * Number(product.unitPrice || 0),
    0
  );
  const categories = new Set(products.map((product) => product.category).filter(Boolean)).size;
  const averagePrice = products.length
    ? Math.round(products.reduce((sum, product) => sum + Number(product.unitPrice || 0), 0) / products.length)
    : 0;

  return (
    <div className="page-shell">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-600">Inventory</p>
          <h1 className="section-title mt-2">Product Management</h1>
          <p className="section-subtitle">Create products, monitor stock levels, and keep supplier records tidy.</p>
        </div>
        <div className="rounded-[8px] border border-teal-100 bg-teal-50 px-5 py-3 text-right">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal-700">Total value</p>
          <p className="text-2xl font-extrabold text-slate-950">RWF {inventoryValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-4 gap-5">
        <div className="card metric-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-500">Products</p>
            <Boxes className="h-5 w-5 text-teal-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-950">{products.length}</p>
        </div>
        <div className="card metric-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-500">Stock units</p>
            <Truck className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-950">{totalStock.toLocaleString()}</p>
        </div>
        <div className="card metric-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-500">Categories</p>
            <ShieldAlert className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-950">{categories}</p>
        </div>
        <div className="card metric-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-500">Avg. price</p>
            <CircleDollarSign className="h-5 w-5 text-violet-600" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-slate-950">RWF {averagePrice.toLocaleString()}</p>
        </div>
      </div>

      {message.text && (
        <div
          className={`mb-6 flex items-center gap-3 rounded-[8px] border px-4 py-3 text-sm font-bold ${
            message.type === 'success'
              ? 'border-green-200 bg-green-50 text-green-700'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          <CheckCircle2 className="h-5 w-5" />
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-[410px_1fr] gap-8">
        <div className="card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-teal-50 text-teal-700">
              <PackagePlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">Add product</h2>
              <p className="text-sm text-slate-500">Required fields are marked with *</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Product Code *"
              value={form.productCode}
              onChange={(e) => setForm({ ...form, productCode: e.target.value })}
              className="input-field"
              required
            />
            <input
              type="text"
              placeholder="Product Name *"
              value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })}
              className="input-field"
              required
            />
            <input
              type="text"
              placeholder="Category *"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="input-field"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Quantity in Stock *"
                value={form.quantityInStock}
                onChange={(e) => setForm({ ...form, quantityInStock: e.target.value })}
                className="input-field"
                required
              />
              <input
                type="number"
                placeholder="Unit Price (RWF) *"
                value={form.unitPrice}
                onChange={(e) => setForm({ ...form, unitPrice: e.target.value })}
                className="input-field"
                required
              />
            </div>

            <input
              type="text"
              placeholder="Supplier Name *"
              value={form.supplierName}
              onChange={(e) => setForm({ ...form, supplierName: e.target.value })}
              className="input-field"
              required
            />
            <input
              type="date"
              value={form.dateReceived}
              onChange={(e) => setForm({ ...form, dateReceived: e.target.value })}
              className="input-field"
              required
            />

            <button type="submit" disabled={loading} className="primary-button w-full">
              {loading ? 'Adding Product...' : 'Add Product'}
            </button>
          </form>
        </div>

        <div className="card p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">All products</h2>
              <p className="text-sm text-slate-500">{products.length} records in the catalog</p>
            </div>
            <span className="rounded-[8px] bg-slate-100 px-3 py-2 text-xs font-extrabold uppercase tracking-[0.1em] text-slate-500">
              Live
            </span>
          </div>

          <div className="table-wrap max-h-[640px] overflow-auto">
            <table className="data-table">
              <thead className="sticky top-0">
                <tr>
                  <th className="text-left">Code</th>
                  <th className="text-left">Name</th>
                  <th className="text-left">Category</th>
                  <th className="text-right">Stock</th>
                  <th className="text-right">Price</th>
                  <th className="text-left">Supplier</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, index) => (
                  <tr key={p.productCode} style={{ animation: `floatUp 420ms ease ${index * 35}ms both` }}>
                    <td className="font-mono font-bold text-slate-900">{p.productCode}</td>
                    <td className="font-semibold text-slate-900">{p.productName}</td>
                    <td>
                      <span className="rounded-[8px] bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                        {p.category}
                      </span>
                    </td>
                    <td className="text-right font-extrabold text-slate-950">{p.quantityInStock}</td>
                    <td className="text-right font-semibold">RWF {Number(p.unitPrice).toLocaleString()}</td>
                    <td className="text-sm">{p.supplierName}</td>
                  </tr>
                ))}
                {!products.length && (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-sm font-semibold text-slate-500">
                      No products yet. Add the first product from the form.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
