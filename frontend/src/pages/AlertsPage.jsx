import React from 'react';
import { Activity, AlertTriangle, Droplets, Car, Users, TrendingUp } from 'lucide-react';

const AlertsPage = () => {
  return (
    <div className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="section-title">AI Pattern Detection & Alerts</h1>
          <p className="section-subtitle">
            Our system actively monitors thousands of complaints to detect large-scale public issues, 
            triggering automatic escalations before problems become crises.
          </p>
        </div>

        <div className="grid grid-3">
          {/* Alert 1 */}
          <div className="card border-l-4 border-danger" style={{ borderLeftColor: 'var(--color-danger)' }}>
            <div className="flex items-center gap-3 mb-4 border-b pb-3">
              <div className="bg-danger-bg text-danger p-2 rounded-md">
                <Droplets size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Water Crisis Alert</h3>
                <div className="text-xs text-muted">Tirunelveli District</div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="text-xs font-semibold text-grey-500 uppercase tracking-wide mb-1">AI Trigger Condition</div>
              <div className="bg-grey-50 p-3 rounded-md text-sm font-medium border border-grey-200 flex items-start gap-2">
                <TrendingUp size={16} className="text-danger mt-0.5 flex-shrink-0" />
                <span>50+ "No Water" complaints clustered in Palayamkottai zone within 72 hours.</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-grey-500 uppercase tracking-wide mb-1">System Action</div>
              <ul className="text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-danger"></div>
                  Auto-escalated to District Collector
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-warning"></div>
                  Alerted State Water Minister Dashboard
                </li>
              </ul>
            </div>
          </div>

          {/* Alert 2 */}
          <div className="card border-l-4 border-warning" style={{ borderLeftColor: 'var(--color-warning)' }}>
            <div className="flex items-center gap-3 mb-4 border-b pb-3">
              <div className="bg-warning-bg text-warning p-2 rounded-md">
                <Users size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Pension Processing</h3>
                <div className="text-xs text-muted">Statewide Issue</div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="text-xs font-semibold text-grey-500 uppercase tracking-wide mb-1">AI Trigger Condition</div>
              <div className="bg-grey-50 p-3 rounded-md text-sm font-medium border border-grey-200 flex items-start gap-2">
                <Activity size={16} className="text-warning mt-0.5 flex-shrink-0" />
                <span>200+ complaints about "Old Age Pension delay" across 5 separate districts.</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-grey-500 uppercase tracking-wide mb-1">System Action</div>
              <ul className="text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-warning"></div>
                  Flagged as systemic policy/funding delay
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-info"></div>
                  Report sent to Finance Secretary
                </li>
              </ul>
            </div>
          </div>

          {/* Alert 3 */}
          <div className="card border-l-4 border-danger" style={{ borderLeftColor: 'var(--color-danger)' }}>
            <div className="flex items-center gap-3 mb-4 border-b pb-3">
              <div className="bg-danger-bg text-danger p-2 rounded-md">
                <Car size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Road Safety Emergency</h3>
                <div className="text-xs text-muted">NH-45, Chengalpattu</div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="text-xs font-semibold text-grey-500 uppercase tracking-wide mb-1">AI Trigger Condition</div>
              <div className="bg-grey-50 p-3 rounded-md text-sm font-medium border border-grey-200 flex items-start gap-2">
                <AlertTriangle size={16} className="text-danger mt-0.5 flex-shrink-0" />
                <span>Spike in accident-related complaints mentioning "unmarked diversion" near km 42.</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-grey-500 uppercase tracking-wide mb-1">System Action</div>
              <ul className="text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-danger"></div>
                  Emergency work order generated
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-navy"></div>
                  Alert sent to Highway Patrol & NHAI
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsPage;
