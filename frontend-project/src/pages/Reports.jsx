import { useEffect, useState } from 'react';
import { BarChart3, CalendarDays, CalendarRange, Clock3 } from 'lucide-react';
import API from '../utils/api';

export default function Reports() {
  const [daily, setDaily] = useState([]);
  const [weekly, setWeekly] = useState([]);
  const [monthly, setMonthly] = useState([]);

  useEffect(() => {
    API.get('/reports/daily').then((res) => setDaily(res.data));
    API.get('/reports/weekly').then((res) => setWeekly(res.data));
    API.get('/reports/monthly').then((res) => setMonthly(res.data));
  }, []);

  const ReportTable = ({ title, data, icon: Icon, tone }) => (
    <div className="card p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className={`flex h-11 w-11 items-center justify-center rounded-[8px] ${tone}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-extrabold text-slate-950">{title}</h3>
          <p className="text-sm text-slate-500">{data.length} stock movement rows</p>
        </div>
      </div>
      <div className="table-wrap max-h-[470px] overflow-auto">
        <table className="data-table">
          <thead className="sticky top-0">
            <tr>
              <th className="text-left">Product Code</th>
              <th className="text-left">Type</th>
              <th className="text-right">Total Quantity</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={`${item.productCode}-${item.transactionType}-${index}`}>
                <td className="font-mono font-bold text-slate-900">{item.productCode}</td>
                <td>
                  <span
                    className={`rounded-[8px] px-3 py-1 text-xs font-extrabold ${
                      item.transactionType === 'IN' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {item.transactionType}
                  </span>
                </td>
                <td className="text-right font-extrabold text-slate-950">{item.totalMoved}</td>
              </tr>
            ))}
            {!data.length && (
              <tr>
                <td colSpan="3" className="py-12 text-center text-sm font-semibold text-slate-500">
                  No report data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="page-shell">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-600">Analytics</p>
          <h1 className="section-title mt-2">Stock Movement Reports</h1>
          <p className="section-subtitle">Compare daily, weekly, and monthly product movement totals.</p>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-[8px] bg-teal-50 text-teal-700">
          <BarChart3 className="h-7 w-7" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <ReportTable title="Daily Report" data={daily} icon={Clock3} tone="bg-teal-50 text-teal-700" />
        <ReportTable title="Weekly Report" data={weekly} icon={CalendarDays} tone="bg-blue-50 text-blue-700" />
        <ReportTable title="Monthly Report" data={monthly} icon={CalendarRange} tone="bg-violet-50 text-violet-700" />
      </div>
    </div>
  );
}
