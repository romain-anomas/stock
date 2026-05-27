import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, Search, User } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-white/70 bg-white/80 px-8 py-4 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex w-[1180px] items-center justify-between">
        <div className="flex h-11 w-[420px] items-center gap-3 rounded-[8px] border border-slate-200 bg-slate-50 px-4 text-slate-500 shadow-inner">
          <Search className="h-4 w-4" />
          <span className="text-sm font-medium">Search inventory, warehouses, reports</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-slate-200 bg-white text-slate-600 transition duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:text-teal-700"
          >
            <Bell className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-3 rounded-[8px] border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <div className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-teal-50">
              <User className="h-5 w-5 text-teal-700" />
            </div>
            <div className="text-sm leading-tight">
              <p className="font-bold text-slate-800">Store Manager</p>
              <p className="text-xs font-medium text-slate-500">StockHub Ltd</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="ghost-button border-red-100 text-red-600 hover:border-red-200 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
