import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const DashboardLayout = ({ children, role }) => {
  return (
    <div className="dashboard-layout">
      <Header />
      <Sidebar role={role} />
      <main className="dashboard-content">
        <div className="container" style={{ padding: 0 }}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
