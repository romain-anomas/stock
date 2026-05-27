import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Boxes, Lock, User } from 'lucide-react';
import API from '../utils/api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/login', { username, password });
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen min-w-[1180px] items-center justify-center bg-slate-950 px-10">
      <div className="grid w-[980px] grid-cols-[1fr_420px] overflow-hidden rounded-[8px] bg-white shadow-[0_35px_90px_rgba(0,0,0,0.35)]">
        <div className="relative bg-slate-950 p-10 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-teal-500">
              <Boxes className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold">StockHub</h1>
              <p className="text-sm text-slate-400">Kigali Inventory OS</p>
            </div>
          </div>

          <div className="mt-24">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-300">Manager Portal</p>
            <h2 className="mt-4 text-[42px] font-extrabold leading-tight tracking-normal">Control your stock with confidence.</h2>
            <p className="mt-4 max-w-sm text-sm font-medium leading-6 text-slate-300">
              Products, warehouses, transactions, and reports in one focused desktop workspace.
            </p>
          </div>
        </div>

        <div className="p-10">
          <h2 className="text-3xl font-extrabold text-slate-950">Welcome back</h2>
          <p className="mt-2 text-sm font-medium text-slate-500">Sign in to continue to StockHub.</p>

          {error && (
            <p className="mt-6 rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-bold text-red-600">
              {error}
            </p>
          )}

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Username</span>
              <div className="relative">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input-field pl-11"
                  required
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Password</span>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  placeholder="password123"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-11"
                  required
                />
              </div>
            </label>

            <button type="submit" className="primary-button w-full">Login</button>
          </form>

          <p className="mt-6 rounded-[8px] bg-slate-50 px-4 py-3 text-center text-sm font-bold text-slate-500">
            Demo: admin / password123
          </p>
        </div>
      </div>
    </div>
  );
}
