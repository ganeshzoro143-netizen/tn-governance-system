import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, CheckCircle, Clock, AlertCircle, Image as ImageIcon } from 'lucide-react';

const ComplaintTracking = () => {
  const location = useLocation();
  const [complaintId, setComplaintId] = useState('');
  const [mobile, setMobile] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const idFromUrl = params.get('id');
    if (idFromUrl) {
      setComplaintId(idFromUrl);
      // Auto-search if ID is in URL (for demo purposes we don't require mobile here)
      handleSearch(new Event('submit'), idFromUrl);
    }
  }, [location]);

  const handleSearch = (e, idOverride = null) => {
    if (e) e.preventDefault();
    setIsSearching(true);
    
    // Simulate API search
    setTimeout(() => {
      setIsSearching(false);
      setResult({
        id: idOverride || complaintId || 'TN-491023',
        status: 'assigned', // submitted, assigned, progress, solved
        category: 'Water Supply',
        department: 'TWAD Board',
        district: 'Chennai',
        submittedAt: '2023-10-24T09:30:00Z',
        deadline: '2023-10-26T09:30:00Z',
        officer: 'Mr. Kumar V. (District Water Officer)',
        officerPhone: '+91 98765 43210',
        description: 'No water supply in 4th Street, Anna Nagar for the past 2 days.'
      });
    }, 1000);
  };

  const renderTimeline = (status) => {
    const stages = ['submitted', 'assigned', 'progress', 'solved'];
    const currentIndex = stages.indexOf(status);

    return (
      <div className="timeline">
        <div className={`timeline-step ${currentIndex >= 0 ? 'timeline-step--completed' : ''} ${currentIndex === 0 ? 'timeline-step--active' : ''}`}>
          <div className="timeline-step__dot"><CheckCircle size={20} /></div>
          <div className="timeline-step__line"></div>
          <div className="timeline-step__label">Submitted</div>
        </div>
        <div className={`timeline-step ${currentIndex >= 1 ? 'timeline-step--completed' : ''} ${currentIndex === 1 ? 'timeline-step--active' : ''}`}>
          <div className="timeline-step__dot">2</div>
          <div className="timeline-step__line"></div>
          <div className="timeline-step__label">Assigned</div>
        </div>
        <div className={`timeline-step ${currentIndex >= 2 ? 'timeline-step--completed' : ''} ${currentIndex === 2 ? 'timeline-step--active' : ''}`}>
          <div className="timeline-step__dot">3</div>
          <div className="timeline-step__line"></div>
          <div className="timeline-step__label">In Progress</div>
        </div>
        <div className={`timeline-step ${currentIndex >= 3 ? 'timeline-step--completed' : ''} ${currentIndex === 3 ? 'timeline-step--active' : ''}`}>
          <div className="timeline-step__dot">4</div>
          <div className="timeline-step__label">Resolved</div>
        </div>
      </div>
    );
  };

  return (
    <div className="page-header">
      <div className="container text-center">
        <h1 className="page-header__title">Track Complaint Status</h1>
        <p className="page-header__desc">Enter your Complaint ID and registered mobile number to check real-time status.</p>
      </div>

      <div className="container mt-8" style={{ marginTop: '-40px' }}>
        <div className="card tracking-search">
          <form onSubmit={handleSearch} className="tracking-search__form">
            <div className="form-group flex-1 mb-0">
              <label className="form-label">Complaint ID</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. TN-123456" 
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                required
              />
            </div>
            <div className="form-group flex-1 mb-0">
              <label className="form-label">Mobile Number</label>
              <input 
                type="tel" 
                className="form-input" 
                placeholder="10 digits" 
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={isSearching} style={{ height: '42px', marginBottom: '0' }}>
              {isSearching ? 'Searching...' : <><Search size={18} /> Track</>}
            </button>
          </form>
        </div>

        {result && (
          <div className="tracking-result animate-fade-in-up">
            <div className="card mb-6">
              <div className="card-header border-b pb-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-navy">Complaint {result.id}</h3>
                  <div className="text-sm text-muted mt-1">{result.category} • {result.district}</div>
                </div>
                <div className="badge badge--assigned" style={{ fontSize: '14px', padding: '6px 12px' }}>
                  Status: Assigned
                </div>
              </div>

              {renderTimeline(result.status)}

              <div className="alert-card alert-card--info mt-8 mb-6">
                <div className="flex gap-3">
                  <Clock className="text-info flex-shrink-0" size={24} />
                  <div>
                    <h4 className="alert-card__title">Current Status: Assigned to Officer</h4>
                    <p className="alert-card__desc">Your complaint has been processed by our AI and assigned to the relevant department. The officer has acknowledged it and work will begin shortly.</p>
                    <p className="alert-card__time">Target Resolution: {new Date(result.deadline).toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="tracking-details">
                <div className="card bg-grey-50 border-light p-4">
                  <h4 className="text-sm font-semibold mb-3 border-b pb-2">Assigned Official</h4>
                  <div className="mb-2">
                    <div className="tracking-detail__label">Officer Name</div>
                    <div className="tracking-detail__value">{result.officer}</div>
                  </div>
                  <div className="mb-2">
                    <div className="tracking-detail__label">Department</div>
                    <div className="tracking-detail__value">{result.department}</div>
                  </div>
                  <div>
                    <div className="tracking-detail__label">Contact</div>
                    <div className="tracking-detail__value">{result.officerPhone}</div>
                  </div>
                </div>

                <div className="card bg-grey-50 border-light p-4">
                  <h4 className="text-sm font-semibold mb-3 border-b pb-2">Complaint Details</h4>
                  <div className="mb-3">
                    <div className="tracking-detail__label">Description</div>
                    <div className="tracking-detail__value text-sm font-normal">{result.description}</div>
                  </div>
                  <div>
                    <div className="tracking-detail__label">Submitted On</div>
                    <div className="tracking-detail__value">{new Date(result.submittedAt).toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintTracking;
