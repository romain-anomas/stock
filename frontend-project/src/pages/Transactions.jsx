import { useEffect, useState } from 'react';
import { ArrowRightLeft, Pencil, Plus, Trash2, X } from 'lucide-react';
import API from '../utils/api';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    transactionDate: new Date().toISOString().split('T')[0],
    quantityMoved: '',
    transactionType: 'IN',
    productCode: '',
    warehouseCode: '',
    userID: 1,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [transRes, prodRes, wareRes] = await Promise.all([
      API.get('/transactions'),
      API.get('/products'),
      API.get('/warehouses'),
    ]);
    setTransactions(transRes.data);
    setProducts(prodRes.data);
    setWarehouses(wareRes.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await API.put(`/transactions/${editingId}`, {
        quantityMoved: form.quantityMoved,
        transactionType: form.transactionType,
      });
    } else {
      await API.post('/transactions', form);
    }
    fetchData();
    setShowModal(false);
    resetForm();
  };

  const handleEdit = (transaction) => {
    setForm({
      transactionDate: transaction.transactionDate.split('T')[0],
      quantityMoved: transaction.quantityMoved,
      transactionType: transaction.transactionType,
      productCode: transaction.productCode,
      warehouseCode: transaction.warehouseCode,
      userID: transaction.userID,
    });
    setEditingId(transaction.transactionID);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      await API.delete(`/transactions/${id}`);
      fetchData();
    }
  };

  const resetForm = () => {
    setForm({
      transactionDate: new Date().toISOString().split('T')[0],
      quantityMoved: '',
      transactionType: 'IN',
      productCode: '',
      warehouseCode: '',
      userID: 1,
    });
    setEditingId(null);
  };

  return (
    <div className="page-shell">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-600">Movement</p>
          <h1 className="section-title mt-2">Stock Transactions</h1>
          <p className="section-subtitle">Record stock coming in and going out of warehouses.</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="primary-button"
        >
          <Plus className="h-4 w-4" />
          New Transaction
        </button>
      </div>

      <div className="card p-6">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-violet-50 text-violet-700">
              <ArrowRightLeft className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">Transaction log</h2>
              <p className="text-sm text-slate-500">{transactions.length} records available</p>
            </div>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th className="text-left">Date</th>
                <th className="text-left">Product</th>
                <th className="text-left">Warehouse</th>
                <th className="text-left">Type</th>
                <th className="text-left">Quantity</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction, index) => (
                <tr key={transaction.transactionID} style={{ animation: `floatUp 420ms ease ${index * 35}ms both` }}>
                  <td className="font-semibold">{new Date(transaction.transactionDate).toLocaleDateString()}</td>
                  <td className="font-mono font-bold text-slate-900">{transaction.productCode}</td>
                  <td className="font-mono text-slate-600">{transaction.warehouseCode}</td>
                  <td>
                    <span
                      className={`rounded-[8px] px-3 py-1 text-xs font-extrabold ${
                        transaction.transactionType === 'IN' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {transaction.transactionType}
                    </span>
                  </td>
                  <td className="font-extrabold text-slate-950">{transaction.quantityMoved}</td>
                  <td className="text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(transaction)}
                        className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-blue-50 text-blue-700 transition hover:bg-blue-100"
                        aria-label="Edit transaction"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(transaction.transactionID)}
                        className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-red-50 text-red-700 transition hover:bg-red-100"
                        aria-label="Delete transaction"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!transactions.length && (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-sm font-semibold text-slate-500">
                    No transactions recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm">
          <div className="card w-[460px] p-7 shadow-[0_30px_80px_rgba(15,23,42,0.32)]" style={{ animation: 'pageIn 220ms ease both' }}>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-950">{editingId ? 'Edit Transaction' : 'New Transaction'}</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-slate-100 text-slate-600 hover:bg-slate-200"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <select value={form.productCode} onChange={(e) => setForm({ ...form, productCode: e.target.value })} className="input-field" required>
                <option value="">Select Product</option>
                {products.map((product) => (
                  <option key={product.productCode} value={product.productCode}>{product.productName}</option>
                ))}
              </select>
              <select value={form.warehouseCode} onChange={(e) => setForm({ ...form, warehouseCode: e.target.value })} className="input-field" required>
                <option value="">Select Warehouse</option>
                {warehouses.map((warehouse) => (
                  <option key={warehouse.warehouseCode} value={warehouse.warehouseCode}>{warehouse.warehouseName}</option>
                ))}
              </select>
              <input type="date" value={form.transactionDate} onChange={(e) => setForm({ ...form, transactionDate: e.target.value })} className="input-field" required />
              <select value={form.transactionType} onChange={(e) => setForm({ ...form, transactionType: e.target.value })} className="input-field">
                <option value="IN">Stock In</option>
                <option value="OUT">Stock Out</option>
              </select>
              <input type="number" placeholder="Quantity" value={form.quantityMoved} onChange={(e) => setForm({ ...form, quantityMoved: e.target.value })} className="input-field" required />

              <div className="grid grid-cols-2 gap-4 pt-3">
                <button type="button" onClick={() => setShowModal(false)} className="ghost-button">Cancel</button>
                <button type="submit" className="primary-button">{editingId ? 'Update' : 'Record'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
