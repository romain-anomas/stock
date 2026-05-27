import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Package, Warehouse, ArrowRightLeft, BarChart3, LogOut, Boxes } from 'lucide-react';

const menuItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: Package, label: "Products", path: "/products" },
  { icon: Warehouse, label: "Warehouses", path: "/warehouses" },
  { icon: ArrowRightLeft, label: "Transactions", path: "/transactions" },
  { icon: BarChart3, label: "Reports", path: "/reports" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-[280px] flex-col border-r border-slate-900 bg-slate-950 px-5 py-6 text-white shadow-[18px_0_50px_rgba(15,23,42,0.18)]">
      <div className="mb-8 flex items-center gap-3 rounded-[8px] bg-white/5 p-3 ring-1 ring-white/10">
        <div className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-teal-500 text-white shadow-[0_12px_26px_rgba(20,184,166,0.25)]">
          <Boxes className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold tracking-normal">StockHub</h1>
          <p className="text-xs font-medium text-slate-400">Kigali Inventory OS</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`group flex w-full items-center gap-3 rounded-[8px] px-4 py-3 text-left text-sm font-bold transition duration-200 ${
              location.pathname === item.path
                ? 'bg-teal-500 text-white shadow-[0_14px_28px_rgba(20,184,166,0.24)]'
                : 'text-slate-300 hover:translate-x-1 hover:bg-white/10 hover:text-white'
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="rounded-[8px] border border-white/10 bg-white/5 p-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Today</p>
        <p className="mt-2 text-2xl font-extrabold">Live stock</p>
        <p className="mt-1 text-sm text-slate-400">Fast warehouse decisions with clean product data.</p>
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-[8px] px-4 py-3 text-sm font-bold text-red-300 transition duration-200 hover:bg-red-500/10 hover:text-red-200"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
