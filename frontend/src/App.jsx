import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DashboardLayout from './components/layout/DashboardLayout';
import { Hammer } from 'lucide-react';

// Public Pages
import Home from './pages/Home';
import ComplaintForm from './pages/ComplaintForm';
import ComplaintTracking from './pages/ComplaintTracking';
import AIRoutingFlow from './pages/AIRoutingFlow';
import AlertsPage from './pages/AlertsPage';
import LoginPage from './pages/LoginPage';

// Dashboard Pages
import OfficerDashboard from './pages/OfficerDashboard';
import MinisterDashboard from './pages/MinisterDashboard';
import CMDashboard from './pages/CMDashboard';

// Placeholder for unbuilt dashboard sub-pages
const UnderConstruction = ({ role }) => (
  <DashboardLayout role={role}>
    <div className="flex-col flex-center text-center" style={{ minHeight: '60vh' }}>
      <div className="bg-navy-50 text-navy p-6 rounded-full mb-6">
        <Hammer size={48} />
      </div>
      <h1 className="dashboard-title mb-2">Module Under Construction</h1>
      <p className="text-muted max-w-md mx-auto">
        This section of the portal is currently being developed and will be available in the next release.
      </p>
    </div>
  </DashboardLayout>
);

// Placeholder for unbuilt public pages
const PublicUnderConstruction = () => (
  <Layout>
    <div className="section text-center" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <Hammer size={48} className="text-navy mb-4" />
      <h1 className="section-title">Coming Soon</h1>
      <p className="text-muted">This public page is currently under construction.</p>
    </div>
  </Layout>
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
        
        {/* Other public links in footer */}
        <Route path="/benefits" element={<PublicUnderConstruction />} />
        <Route path="/hierarchy" element={<PublicUnderConstruction />} />

        {/* Officer Dashboard Routes */}
        <Route path="/officer/dashboard" element={<OfficerDashboard />} />
        <Route path="/officer/*" element={<UnderConstruction role="officer" />} />

        {/* Minister Dashboard Routes */}
        <Route path="/minister/dashboard" element={<MinisterDashboard />} />
        <Route path="/minister/*" element={<UnderConstruction role="minister" />} />

        {/* CM Dashboard Routes */}
        <Route path="/cm/dashboard" element={<CMDashboard />} />
        <Route path="/cm/*" element={<UnderConstruction role="cm" />} />
        
        {/* Fallback 404 */}
        <Route path="*" element={<PublicUnderConstruction />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
