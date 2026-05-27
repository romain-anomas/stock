import { useEffect, useState } from 'react';
import { MapPin, Warehouse } from 'lucide-react';
import API from '../utils/api';

export default function Warehouses() {
  const [warehouses, setWarehouses] = useState([]);
  const [form, setForm] = useState({
    warehouseCode: '',
    warehouseName: '',
    warehouseLocation: '',
  });

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const fetchWarehouses = async () => {
    const res = await API.get('/warehouses');
    setWarehouses(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/warehouses', form);
    fetchWarehouses();
    setForm({ warehouseCode: '', warehouseName: '', warehouseLocation: '' });
  };

  return (
    <div className="page-shell">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-600">Locations</p>
          <h1 className="section-title mt-2">Warehouse Management</h1>
          <p className="section-subtitle">Register and review all storage points across Kigali.</p>
        </div>
        <div className="rounded-[8px] border border-blue-100 bg-blue-50 px-5 py-3 text-right">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-700">Registered</p>
          <p className="text-2xl font-extrabold text-slate-950">{warehouses.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-[390px_1fr] gap-8">
        <div className="card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-blue-50 text-blue-700">
              <Warehouse className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-950">Add warehouse</h2>
              <p className="text-sm text-slate-500">Create a storage location record.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Warehouse Code"
              value={form.warehouseCode}
              onChange={(e) => setForm({ ...form, warehouseCode: e.target.value })}
              className="input-field"
              required
            />
            <input
              type="text"
              placeholder="Warehouse Name"
              value={form.warehouseName}
              onChange={(e) => setForm({ ...form, warehouseName: e.target.value })}
              className="input-field"
              required
            />
            <input
              type="text"
              placeholder="Location (e.g. Remera, Kigali)"
              value={form.warehouseLocation}
              onChange={(e) => setForm({ ...form, warehouseLocation: e.target.value })}
              className="input-field"
              required
            />
            <button type="submit" className="primary-button w-full">Add Warehouse</button>
          </form>
        </div>

        <div className="card p-6">
          <h2 className="mb-5 text-xl font-extrabold text-slate-950">Registered warehouses</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="text-left">Code</th>
                  <th className="text-left">Name</th>
                  <th className="text-left">Location</th>
                </tr>
              </thead>
              <tbody>
                {warehouses.map((warehouse, index) => (
                  <tr key={warehouse.warehouseCode} style={{ animation: `floatUp 420ms ease ${index * 45}ms both` }}>
                    <td className="font-mono font-bold text-slate-900">{warehouse.warehouseCode}</td>
                    <td className="font-semibold text-slate-900">{warehouse.warehouseName}</td>
                    <td>
                      <span className="inline-flex items-center gap-2 rounded-[8px] bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                        <MapPin className="h-3.5 w-3.5" />
                        {warehouse.warehouseLocation}
                      </span>
                    </td>
                  </tr>
                ))}
                {!warehouses.length && (
                  <tr>
                    <td colSpan="3" className="py-12 text-center text-sm font-semibold text-slate-500">
                      No warehouses registered yet.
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
