import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { StatCard, StatusBadge } from '../components/charts/StatCard';
import { FileText, AlertTriangle, Clock, Target, MoreVertical, Paperclip } from 'lucide-react';

const OfficerDashboard = () => {
  const mockComplaints = [
    { id: 'TN-491023', citizen: 'Rajesh K.', district: 'Chennai', category: 'Water Supply', priority: 'High', status: 'Assigned', deadline: 'Today, 14:00' },
    { id: 'TN-491024', citizen: 'Priya M.', district: 'Chennai', category: 'Drainage', priority: 'Medium', status: 'In Progress', deadline: 'Tomorrow, 10:00' },
    { id: 'TN-491011', citizen: 'Suresh V.', district: 'Chennai', category: 'Water Supply', priority: 'High', status: 'Overdue', deadline: 'Yesterday, 18:00' },
    { id: 'TN-490998', citizen: 'Anita R.', district: 'Chennai', category: 'Water Tax', priority: 'Low', status: 'Solved', deadline: 'Oct 23, 17:00' },
  ];

  return (
    <DashboardLayout role="officer">
      <div className="flex-between mb-8">
        <div>
          <h1 className="dashboard-title">Officer Dashboard</h1>
          <p className="dashboard-subtitle" style={{ marginBottom: 0 }}>Overview of your assigned complaints and tasks.</p>
        </div>
        <button className="btn btn-primary">Download Report</button>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Assigned Today" 
          value="12" 
          icon={<FileText size={24} />} 
          color="navy"
          trend="up"
          trendValue="+2 from yesterday"
        />
        <StatCard 
          title="High Priority" 
          value="4" 
          icon={<AlertTriangle size={24} />} 
          color="danger" 
        />
        <StatCard 
          title="Overdue" 
          value="1" 
          icon={<Clock size={24} />} 
          color="warning" 
        />
        <StatCard 
          title="Resolution Rate" 
          value="92%" 
          icon={<Target size={24} />} 
          color="green"
          trend="up"
          trendValue="Top 10% in state"
        />
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">My Action Items</h2>
          <div className="flex gap-2">
            <select className="form-select" style={{ padding: '4px 12px', fontSize: '14px' }} defaultValue="all">
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
            </select>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Citizen</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Deadline</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {mockComplaints.map((c) => (
                <tr key={c.id}>
                  <td className="font-semibold text-navy">{c.id}</td>
                  <td>{c.citizen}</td>
                  <td>{c.category}</td>
                  <td><StatusBadge status={c.priority} /></td>
                  <td><StatusBadge status={c.status} /></td>
                  <td className={c.status === 'Overdue' ? 'text-danger font-semibold' : ''}>{c.deadline}</td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-sm btn-secondary">Update</button>
                      <button className="btn-icon text-muted hover:text-navy" aria-label="More options"><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OfficerDashboard;
