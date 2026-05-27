import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen bg-transparent">
      <Sidebar />
      <div className="ml-[280px] min-h-screen">
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
