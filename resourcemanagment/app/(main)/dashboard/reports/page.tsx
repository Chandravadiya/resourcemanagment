// app/reports/page.tsx
'use client';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReportsPage() {
  const usageTrendsData = [
    { month: 'Jan', usage: 400 },
    { month: 'Feb', usage: 300 },
    { month: 'Mar', usage: 550 },
    { month: 'Apr', usage: 450 },
    { month: 'May', usage: 600 },
    { month: 'Jun', usage: 500 },
    { month: 'Jul', usage: 700 },
    { month: 'Aug', usage: 650 },
    { month: 'Sep', usage: 800 },
    { month: 'Oct', usage: 750 },
    { month: 'Nov', usage: 600 },
    { month: 'Dec', usage: 850 },
  ];
  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 gap-2 flex-wrap">
        <div>
          <h3 className="fw-bold mb-1">Reports & Insights</h3>
          <p className="text-muted small mb-0">Generate export-ready summaries for decision makers.</p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <select className="form-select form-select-sm shadow-sm">
            <option>Monthly Summary</option>
            <option>Quarterly Summary</option>
            <option>Yearly Summary</option>
          </select>
          <button className="btn btn-outline-secondary btn-sm rounded-pill">
            <i className="bi bi-cloud-arrow-down me-1"></i>Export CSV
          </button>
          <button className="btn btn-dark btn-sm rounded-pill px-3">
            <i className="bi bi-filetype-pdf me-1"></i>Download PDF
          </button>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {[
          { title: 'Resource Booking Stats', icon: 'bi-file-earmark-bar-graph', color: 'primary', description: 'Utilization and peak hours.' },
          { title: 'Maintenance History', icon: 'bi-clock-history', color: 'info', description: 'Past work orders and SLAs.' },
          { title: 'Approval/Rejection Logs', icon: 'bi-shield-check', color: 'success', description: 'Policy compliance insights.' },
          { title: 'Storage Capacity Report', icon: 'bi-box-seam', color: 'secondary', description: 'Shelf capacity and usage.' },
        ].map((item, i) => (
          <div className="col-md-6 col-lg-3" key={i}>
            <div className="card border-0 shadow-sm p-4 text-center h-100">
              <div className="rounded-circle bg-light d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 56, height: 56 }}>
                <i className={`bi ${item.icon} fs-4 text-${item.color}`}></i>
              </div>
              <h6 className="fw-bold mb-1">{item.title}</h6>
              <p className="small text-muted mb-3">{item.description}</p>
              <button className="btn btn-link btn-sm mt-auto text-decoration-none">View Report</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm mt-2">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">Resource Usage Trends</h5>
          <small className="text-muted">Monthly data • Last 12 months</small>
        </div>
        <div className="card-body">
          <div className="rounded-4 overflow-hidden" style={{ minHeight: 220 }}>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={usageTrendsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#b74b4b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#b74b4b" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#b74b4b', strokeWidth: 1 }}
                />
                <Area type="monotone" dataKey="usage" stroke="#b74b4b" fillOpacity={1} fill="url(#usageGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
