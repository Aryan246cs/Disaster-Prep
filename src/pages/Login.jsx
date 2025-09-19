import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/AuthService';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    try {
      login(email.trim(), password, isAdminLogin);
      navigate(isAdminLogin ? '/admin' : '/');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3 d-flex align-items-center gap-2">
              <i className={`bi ${isAdminLogin ? 'bi-shield-lock' : 'bi-box-arrow-in-right'} text-primary`}></i>
              {isAdminLogin ? 'Admin Login' : 'Login'}
            </h4>
            {error && <div className="alert alert-danger py-2">{error}</div>}
            <div className="d-flex justify-content-center mb-3">
              <div className="btn-group" role="group">
                <button 
                  type="button" 
                  className={`btn btn-sm ${!isAdminLogin ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setIsAdminLogin(false)}
                >
                  <i className="bi bi-person me-1"></i>Student/Teacher
                </button>
                <button 
                  type="button" 
                  className={`btn btn-sm ${isAdminLogin ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setIsAdminLogin(true)}
                >
                  <i className="bi bi-shield-lock me-1"></i>Administrator
                </button>
              </div>
            </div>
            <form onSubmit={onSubmit} className="d-grid gap-3">
              <div>
                <label className="form-label">Email</label>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button className={`btn ${isAdminLogin ? 'btn-warning' : 'btn-primary'}`} type="submit">
                <i className={`bi ${isAdminLogin ? 'bi-shield-lock' : 'bi-box-arrow-in-right'} me-1`}></i>
                {isAdminLogin ? 'Login as Admin' : 'Login'}
              </button>
            </form>
            <div className="small text-muted mt-3">No account? <Link to="/signup">Sign up</Link></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;


