import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { StatCard, StatusBadge } from '../components/charts/StatCard';
import { Users, FileText, AlertTriangle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const MinisterDashboard = () => {
  const districtData = [
    { name: 'Chennai', complaints: 4500, resolved: 3800 },
    { name: 'Coimbatore', complaints: 3200, resolved: 2900 },
    { name: 'Madurai', complaints: 2800, resolved: 2500 },
    { name: 'Salem', complaints: 2100, resolved: 1800 },
    { name: 'Trichy', complaints: 1900, resolved: 1700 },
  ];

  const categoryData = [
    { name: 'Water Supply', value: 45 },
    { name: 'Drainage', value: 30 },
    { name: 'Irrigation', value: 15 },
    { name: 'Others', value: 10 },
  ];
  const COLORS = ['#1a237e', '#283593', '#5c6bc0', '#9fa8da'];

  const topOfficers = [
    { name: 'Ravi S.', district: 'Coimbatore', resolved: 342, score: '98%' },
    { name: 'Kumar V.', district: 'Chennai', resolved: 315, score: '95%' },
    { name: 'Lakshmi N.', district: 'Madurai', resolved: 289, score: '94%' },
  ];

  return (
    <DashboardLayout role="minister">
      <div className="flex-between mb-8">
        <div>
          <h1 className="dashboard-title">Minister Dashboard (Water Resources)</h1>
          <p className="dashboard-subtitle" style={{ marginBottom: 0 }}>Statewide overview of department performance.</p>
        </div>
        <select className="form-select" style={{ width: 'auto' }} defaultValue="this_month">
          <option value="this_month">This Month</option>
          <option value="last_month">Last Month</option>
          <option value="this_year">This Year</option>
        </select>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Complaints" value="14,500" icon={<FileText size={24} />} color="navy" trend="up" trendValue="+5% from last month" />
        <StatCard title="Resolved" value="12,700" icon={<TrendingUp size={24} />} color="green" />
        <StatCard title="Escalated to Secy" value="342" icon={<AlertTriangle size={24} />} color="warning" />
        <StatCard title="Avg Resolution" value="36 hrs" icon={<Clock size={24} />} color="info" trend="down" trendValue="-2 hrs" />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-card__header">
            <h2 className="chart-card__title">District Performance (Top 5)</h2>
          </div>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <RechartsTooltip cursor={{ fill: '#f5f5f5' }} />
                <Bar dataKey="complaints" fill="#e0e0e0" radius={[4, 4, 0, 0]} name="Total" />
                <Bar dataKey="resolved" fill="#1a237e" radius={[4, 4, 0, 0]} name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-card__header">
            <h2 className="chart-card__title">Complaint Categories</h2>
          </div>
          <div style={{ height: '300px', display: 'flex', alignItems: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={2} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ paddingLeft: '20px' }}>
              {categoryData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2 mb-2">
                  <div style={{ width: '12px', height: '12px', backgroundColor: COLORS[index], borderRadius: '2px' }}></div>
                  <span className="text-sm text-grey-700">{entry.name}</span>
                  <span className="text-sm font-semibold ml-auto">{entry.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Top Performing Officers</h2>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Officer Name</th>
                <th>District</th>
                <th>Cases Resolved</th>
                <th>Performance Score</th>
              </tr>
            </thead>
            <tbody>
              {topOfficers.map((o, i) => (
                <tr key={i}>
                  <td className="font-semibold text-navy flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-navy-50 text-navy flex-center text-xs">{o.name.charAt(0)}</div>
                    {o.name}
                  </td>
                  <td>{o.district}</td>
                  <td>{o.resolved}</td>
                  <td><span className="text-success font-semibold">{o.score}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

// Simple Clock icon component since it wasn't imported
const Clock = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);

export default MinisterDashboard;
