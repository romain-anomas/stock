import { useEffect, useState } from 'react';
import { ArrowRightLeft, Boxes, Package, TrendingUp, Warehouse } from 'lucide-react';
import API from '../utils/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalWarehouses: 0,
    totalTransactions: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [prodRes, wareRes, transRes] = await Promise.all([
          API.get('/products'),
          API.get('/warehouses'),
          API.get('/transactions'),
        ]);

        setStats({
          totalProducts: prodRes.data.length,
          totalWarehouses: wareRes.data.length,
          totalTransactions: transRes.data.length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-teal-600', bg: 'bg-teal-50' },
    { label: 'Warehouses', value: stats.totalWarehouses, icon: Warehouse, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Transactions', value: stats.totalTransactions, icon: ArrowRightLeft, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  return (
    <div className="page-shell">
      <div className="mb-8 grid grid-cols-[1fr_360px] gap-8">
        <div className="rounded-[8px] bg-slate-950 p-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.22)]">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-300">StockHub Ltd</p>
          <h1 className="mt-4 text-[42px] font-extrabold leading-tight tracking-normal">Welcome to your inventory command center.</h1>
          <p className="mt-4 max-w-2xl text-sm font-medium leading-6 text-slate-300">
            Kigali City, Rwanda. Track products, warehouses, and daily stock movement from one clean workspace.
          </p>
          <div className="mt-8 flex gap-3">
            <span className="rounded-[8px] bg-white/10 px-4 py-2 text-sm font-bold text-white">Real-time stock</span>
            <span className="rounded-[8px] bg-white/10 px-4 py-2 text-sm font-bold text-white">Manager view</span>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-500">System Status</p>
              <p className="mt-2 text-3xl font-extrabold text-slate-950">Healthy</p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-[8px] bg-green-50 text-green-600">
              <TrendingUp className="h-7 w-7" />
            </div>
          </div>
          <div className="mt-8 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[88%] rounded-full bg-teal-500" />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Inventory services are responding normally.</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="card metric-card p-6 transition duration-200 hover:-translate-y-1">
            <div className={`flex h-12 w-12 items-center justify-center rounded-[8px] ${card.bg} ${card.color}`}>
              <card.icon className="h-6 w-6" />
            </div>
            <p className="mt-5 text-sm font-bold text-slate-500">{card.label}</p>
            <p className="mt-2 text-4xl font-extrabold text-slate-950">{card.value}</p>
          </div>
        ))}

        <div className="card metric-card p-6 transition duration-200 hover:-translate-y-1">
          <div className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-amber-50 text-amber-600">
            <Boxes className="h-6 w-6" />
          </div>
          <p className="mt-5 text-sm font-bold text-slate-500">Workspace</p>
          <p className="mt-2 text-4xl font-extrabold text-slate-950">Live</p>
        </div>
      </div>
    </div>
  );
}
