import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { StatCard, StatusBadge } from '../components/charts/StatCard';
import { Shield, Activity, Users, AlertTriangle, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const CMDashboard = () => {
  const departmentData = [
    { name: 'Water', resolved: 98, pending: 12 },
    { name: 'Roads', resolved: 85, pending: 25 },
    { name: 'Power', resolved: 95, pending: 8 },
    { name: 'Police', resolved: 92, pending: 15 },
    { name: 'Health', resolved: 88, pending: 18 },
    { name: 'Revenue', resolved: 82, pending: 35 },
  ];

  const trendData = [
    { day: 'Mon', complaints: 1200 },
    { day: 'Tue', complaints: 1350 },
    { day: 'Wed', complaints: 1100 },
    { day: 'Thu', complaints: 1400 },
    { day: 'Fri', complaints: 1250 },
    { day: 'Sat', complaints: 800 },
    { day: 'Sun', complaints: 700 },
  ];

  const crisisAlerts = [
    { title: 'Water Crisis Detected', district: 'Tirunelveli', time: '10 mins ago', severity: 'critical' },
    { title: 'Pension Delay Spike', district: 'Statewide', time: '1 hour ago', severity: 'warning' },
  ];

  return (
    <DashboardLayout role="cm">
      <div className="flex-between mb-8">
        <div>
          <h1 className="dashboard-title">Chief Minister's Dashboard</h1>
          <p className="dashboard-subtitle" style={{ marginBottom: 0 }}>Real-time statewide governance insights and crisis monitoring.</p>
        </div>
        <div className="text-sm font-semibold text-grey-500">
          Last updated: <span className="text-navy">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Complaints (MTD)" value="1,24,352" icon={<Activity size={24} />} color="navy" />
        <StatCard title="Overall Resolution Rate" value="89.5%" icon={<Shield size={24} />} color="green" trend="up" trendValue="+1.2%" />
        <StatCard title="Total Pending Cases" value="18,745" icon={<Users size={24} />} color="info" />
        <StatCard title="Escalated to CM Cell" value="7,397" icon={<AlertTriangle size={24} />} color="danger" trend="down" trendValue="-450" />
      </div>

      <div className="grid grid-3 gap-6 mb-8">
        {/* Replaced inline style gridColumn with a responsive class col-span-2 */}
        <div className="card col-span-2">
          <div className="card-header">
            <h2 className="card-title">Department Performance Overview</h2>
          </div>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={80} />
                <Tooltip cursor={{ fill: '#f5f5f5' }} />
                <Bar dataKey="resolved" stackId="a" fill="#2e7d32" radius={[0, 0, 0, 0]} name="Resolved (%)" />
                <Bar dataKey="pending" stackId="a" fill="#e65100" radius={[0, 4, 4, 0]} name="Pending (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <div className="card mb-6">
            <div className="card-header">
              <h2 className="card-title text-danger flex items-center gap-2">
                <AlertTriangle size={18} /> Active Crisis Alerts
              </h2>
            </div>
            <div>
              {crisisAlerts.map((alert, i) => (
                <div key={i} className={`alert-card alert-card--${alert.severity}`}>
                  <h3 className="alert-card__title">{alert.title}</h3>
                  <div className="flex-between">
                    <span className="alert-card__desc">{alert.district}</span>
                    <span className="alert-card__time mt-0">{alert.time}</span>
                  </div>
                </div>
              ))}
              <button className="btn btn-ghost w-full text-sm mt-2 flex-center gap-1" style={{ width: '100%' }}>
                View All Alerts <ArrowRight size={14} />
              </button>
            </div>
          </div>
          
          <div className="card">
             <div className="card-header border-b-0 pb-0">
               <h2 className="card-title text-sm">7-Day Volume Trend</h2>
             </div>
             <div style={{ height: '150px', width: '100%' }}>
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={trendData}>
                   <Tooltip />
                   <Line type="monotone" dataKey="complaints" stroke="#1a237e" strokeWidth={3} dot={false} />
                 </LineChart>
               </ResponsiveContainer>
             </div>
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Low Performing Districts (Action Required)</h2>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>District</th>
                <th>Collector Name</th>
                <th>Resolution Rate</th>
                <th>Overdue Cases</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-navy">Tirunelveli</td>
                <td>Mr. Karthikeyan IAS</td>
                <td className="text-danger font-semibold">72%</td>
                <td>1,450</td>
                <td><StatusBadge status="high" /></td>
              </tr>
              <tr>
                <td className="font-semibold text-navy">Vellore</td>
                <td>Dr. Subbaiah IAS</td>
                <td className="text-warning font-semibold">79%</td>
                <td>980</td>
                <td><StatusBadge status="medium" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CMDashboard;
