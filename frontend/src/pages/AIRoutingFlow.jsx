import React from 'react';
import { Cpu, ArrowRight, User, Settings, Clock, Bell, FileText } from 'lucide-react';

const AIRoutingFlow = () => {
  return (
    <div className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="section-title">AI-Powered Complaint Routing</h1>
          <p className="section-subtitle">
            Discover how our advanced AI system reads, categorizes, and assigns your grievances 
            in milliseconds, eliminating bureaucratic delays.
          </p>
        </div>

        <div className="card mb-12 p-8">
          <h3 className="text-xl font-bold mb-6 text-center">The Workflow</h3>
          
          <div className="flow-container">
            <div className="flow-step">
              <div className="flow-step__icon bg-navy-50 text-navy">
                <User size={24} />
              </div>
              <h4 className="flow-step__title">1. Submission</h4>
              <p className="flow-step__desc">Citizen submits complaint text, voice, or image.</p>
            </div>
            
            <ArrowRight className="flow-arrow" />
            
            <div className="flow-step" style={{ borderColor: 'var(--color-navy)', borderStyle: 'dashed', borderWidth: '2px', background: 'var(--color-navy-50)' }}>
              <div className="flow-step__icon bg-navy text-white">
                <Cpu size={24} />
              </div>
              <h4 className="flow-step__title text-navy">2. AI Analysis</h4>
              <p className="flow-step__desc">NLP model identifies issue category and location.</p>
            </div>
            
            <ArrowRight className="flow-arrow" />
            
            <div className="flow-step">
              <div className="flow-step__icon bg-green-50 text-green">
                <Settings size={24} />
              </div>
              <h4 className="flow-step__title">3. Department Match</h4>
              <p className="flow-step__desc">Maps to correct department & district officer.</p>
            </div>
            
            <ArrowRight className="flow-arrow" />
            
            <div className="flow-step">
              <div className="flow-step__icon bg-gold-50 text-gold">
                <Clock size={24} />
              </div>
              <h4 className="flow-step__title">4. SLA Deadline</h4>
              <p className="flow-step__desc">Auto-sets resolution deadline based on priority.</p>
            </div>
            
            <ArrowRight className="flow-arrow" />
            
            <div className="flow-step">
              <div className="flow-step__icon bg-info-bg text-info">
                <Bell size={24} />
              </div>
              <h4 className="flow-step__title">5. Alerts</h4>
              <p className="flow-step__desc">Notifies officer and sends tracking SMS to citizen.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-2">
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Example Scenario</h3>
            <div className="bg-grey-50 p-4 rounded-md mb-4 border border-grey-200">
              <div className="text-sm text-muted mb-1">Citizen Input:</div>
              <p className="font-medium italic">"There is a huge pothole on Main Road near the market in Tambaram causing daily accidents. Needs immediate fixing."</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Cpu className="text-navy mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-sm">AI Extraction</h4>
                  <ul className="text-sm text-grey-700 mt-1 list-disc pl-4">
                    <li><strong>Category:</strong> Roads & Transport</li>
                    <li><strong>Urgency:</strong> High (Keywords: accidents, immediate)</li>
                    <li><strong>Location:</strong> Tambaram, Chengalpattu District</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-navy text-white">
            <h3 className="text-lg font-bold mb-4 text-white">System Actions Taken</h3>
            
            <div className="space-y-4">
              <div className="bg-white/10 p-4 rounded-md">
                <div className="text-sm opacity-80 mb-1">Assigned Department</div>
                <div className="font-semibold">State Highways Department</div>
              </div>
              
              <div className="bg-white/10 p-4 rounded-md">
                <div className="text-sm opacity-80 mb-1">Assigned Officer</div>
                <div className="font-semibold">Tambaram Zonal Engineer (Roads)</div>
              </div>
              
              <div className="bg-white/10 p-4 rounded-md border-l-4 border-gold">
                <div className="text-sm opacity-80 mb-1">Resolution Deadline Generated</div>
                <div className="font-semibold text-gold-50">48 Hours (High Priority SLA)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRoutingFlow;
