import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DashboardLayout from './components/layout/DashboardLayout';

// Public Pages
import Home from './pages/Home';
import ComplaintForm from './pages/ComplaintForm';
import ComplaintTracking from './pages/ComplaintTracking';
import AIRoutingFlow from './pages/AIRoutingFlow';
import AlertsPage from './pages/AlertsPage';
import LoginPage from './pages/LoginPage';

// Dashboard Pages (Mock)
const MockDashboard = ({ title, role }) => (
  <DashboardLayout role={role}>
    <h1 className="dashboard-title">{title}</h1>
    <p>Dashboard coming soon...</p>
  </DashboardLayout>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/submit-complaint" element={<Layout><ComplaintForm /></Layout>} />
        <Route path="/track-complaint" element={<Layout><ComplaintTracking /></Layout>} />
        <Route path="/ai-routing" element={<Layout><AIRoutingFlow /></Layout>} />
        <Route path="/alerts" element={<Layout><AlertsPage /></Layout>} />
        <Route path="/login" element={<Layout><LoginPage /></Layout>} />

        {/* Dashboard Routes */}
        <Route path="/officer/dashboard" element={<MockDashboard title="Officer Dashboard" role="officer" />} />
        <Route path="/minister/dashboard" element={<MockDashboard title="Minister Dashboard" role="minister" />} />
        <Route path="/cm/dashboard" element={<MockDashboard title="Chief Minister Dashboard" role="cm" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
