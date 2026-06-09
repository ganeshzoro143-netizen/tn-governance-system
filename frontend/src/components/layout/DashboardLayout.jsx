import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

const DashboardLayout = ({ children, role }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Header />
      <div className="dashboard-layout">
        <Sidebar role={role} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      {/* Mobile Sidebar Toggle (Floating Action Button) */}
      <button 
        className="dashboard-mobile-toggle"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open Sidebar"
      >
        <Menu size={24} />
      </button>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="dashboard-overlay" 
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        ></div>
      )}

      <main className="dashboard-content">
        <div className="container" style={{ padding: 0 }}>
          {children}
        </div>
      </main>
    </div>
    </>
  );
};

export default DashboardLayout;
