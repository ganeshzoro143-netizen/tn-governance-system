import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, KeyRound, User } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('officer');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      navigate(`/${role}/dashboard`);
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card__header">
          <div className="login-card__emblem">TN</div>
          <h1 className="login-card__title">Official Portal Login</h1>
          <p className="login-card__subtitle">Authorized Personnel Only</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group mb-6">
            <label className="form-label">Select Role</label>
            <div className="grid grid-3 gap-2">
              <div 
                className={`border rounded-md p-3 text-center cursor-pointer transition-all ${role === 'officer' ? 'border-navy bg-navy-50 text-navy font-semibold' : 'border-grey-300 text-grey-600 hover:bg-grey-50'}`}
                onClick={() => setRole('officer')}
              >
                <User size={20} className="mx-auto mb-1" />
                <div className="text-xs">Officer</div>
              </div>
              <div 
                className={`border rounded-md p-3 text-center cursor-pointer transition-all ${role === 'minister' ? 'border-navy bg-navy-50 text-navy font-semibold' : 'border-grey-300 text-grey-600 hover:bg-grey-50'}`}
                onClick={() => setRole('minister')}
              >
                <Shield size={20} className="mx-auto mb-1" />
                <div className="text-xs">Minister</div>
              </div>
              <div 
                className={`border rounded-md p-3 text-center cursor-pointer transition-all ${role === 'cm' ? 'border-navy bg-navy-50 text-navy font-semibold' : 'border-grey-300 text-grey-600 hover:bg-grey-50'}`}
                onClick={() => setRole('cm')}
              >
                <KeyRound size={20} className="mx-auto mb-1" />
                <div className="text-xs">CM</div>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Government ID / Username</label>
            <input type="text" className="form-input" required defaultValue={`demo_${role}`} />
          </div>

          <div className="form-group mb-6">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" required defaultValue="password" />
          </div>

          <button type="submit" className="btn btn-primary w-full flex-center" disabled={isLoading} style={{ width: '100%', height: '48px' }}>
            {isLoading ? 'Authenticating...' : 'Secure Login'}
          </button>
          
          <div className="text-center mt-6 text-xs text-grey-500">
            This is a secure government network. Unauthorized access is strictly prohibited and punishable by law.
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
