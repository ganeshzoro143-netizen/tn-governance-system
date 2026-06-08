import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, AlertCircle, CheckCircle2 } from 'lucide-react';

const ComplaintForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [complaintId, setComplaintId] = useState('');

  const categories = [
    "Roads & Transport", "Water Supply", "Electricity", 
    "Ration & PDS", "Pension & Welfare", "Health Services", 
    "Education", "Police & Safety", "Agriculture", 
    "Land & Revenue", "Certificates", "Welfare Schemes"
  ];

  const districts = [
    "Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli", "Tirunelveli", 
    "Vellore", "Erode", "Thoothukudi", "Dindigul", "Thanjavur", "Kanchipuram"
  ]; // Truncated for brevity

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      const newId = `TN-${Math.floor(100000 + Math.random() * 900000)}`;
      setComplaintId(newId);
      setShowSuccess(true);
    }, 1500);
  };

  const handleCloseModal = () => {
    setShowSuccess(false);
    navigate(`/track-complaint?id=${complaintId}`);
  };

  return (
    <div className="form-page">
      <div className="container">
        <div className="form-card">
          <div className="text-center mb-8">
            <h1 className="section-title">Lodge a Public Grievance</h1>
            <p className="text-muted">Please provide accurate details to help us resolve your issue faster.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <h3 className="form-section-title">Personal Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input type="text" className="form-input" required placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Number <span className="required">*</span></label>
                <input type="tel" className="form-input" required placeholder="10-digit mobile number" pattern="[0-9]{10}" />
              </div>
            </div>

            <h3 className="form-section-title">Location Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">District <span className="required">*</span></label>
                <select className="form-select" required defaultValue="">
                  <option value="" disabled>Select District</option>
                  {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Taluk / City <span className="required">*</span></label>
                <input type="text" className="form-input" required placeholder="Enter Taluk or City" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Detailed Address <span className="required">*</span></label>
              <textarea className="form-textarea" required placeholder="Enter exact address/landmark of the issue" style={{ minHeight: '80px' }}></textarea>
            </div>

            <h3 className="form-section-title">Complaint Details</h3>
            <div className="form-group">
              <label className="form-label">Complaint Category <span className="required">*</span></label>
              <select className="form-select" required defaultValue="">
                <option value="" disabled>Select Category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Description <span className="required">*</span></label>
              <textarea className="form-textarea" required placeholder="Describe the issue in detail..."></textarea>
              <div className="form-help">Our AI will analyze this text to route it to the correct department.</div>
            </div>

            <div className="form-group">
              <label className="form-label">Upload Proof (Optional)</label>
              <div className="file-upload">
                <Upload size={32} className="text-muted mx-auto" />
                <div className="file-upload__text">Click to upload images or drag and drop</div>
                <div className="form-help">Max 3 files (JPG, PNG). Max size 5MB each.</div>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '2rem' }}>
              <button type="submit" className="btn btn-primary btn-lg w-full flex-center" disabled={isSubmitting} style={{ width: '100%' }}>
                {isSubmitting ? (
                  <span className="flex-center gap-2"><div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div> Processing...</span>
                ) : (
                  'Submit Grievance'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal text-center">
            <CheckCircle2 size={64} className="text-success mx-auto mb-4" />
            <h2 className="modal-title">Grievance Submitted Successfully!</h2>
            <p className="mb-4">Your complaint has been logged and assigned to the relevant department via our AI routing system.</p>
            
            <div className="card bg-grey-50 mb-6 border-light">
              <div className="text-sm text-muted mb-1">Your Complaint ID</div>
              <div className="text-2xl font-bold text-navy">{complaintId}</div>
            </div>
            
            <div className="alert-card alert-card--info mb-6 text-left">
              <div className="flex gap-2">
                <AlertCircle size={20} className="text-info flex-shrink-0" />
                <div className="text-sm">You will receive an SMS with tracking details shortly. Expected resolution time is 48-72 hours.</div>
              </div>
            </div>
            
            <button className="btn btn-primary w-full" onClick={handleCloseModal} style={{ width: '100%' }}>
              Track Status Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplaintForm;
