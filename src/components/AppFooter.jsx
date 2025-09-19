import React from 'react';
import { Link } from 'react-router-dom';

function AppFooter() {
  return (
    <footer className="footer mt-auto border-top bg-light">
      <div className="container py-4">
        <div className="row g-4">
          {/* Brand Section */}
          <div className="col-12 col-md-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="d-flex align-items-center justify-content-center rounded-circle bg-gradient text-white" style={{width: '32px', height: '32px', background: 'linear-gradient(135deg, #dc3545, #fd7e14)'}}>
                <i className="bi bi-shield-fill-exclamation small"></i>
              </div>
              <span className="fw-bold fs-5 text-dark">D-Prep</span>
            </div>
            <p className="text-muted small mb-3">
              Empowering educational institutions with comprehensive disaster preparedness education and response systems.
            </p>
            <div className="d-flex gap-2">
              <a href="#" className="btn btn-outline-secondary btn-sm rounded-circle" title="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="btn btn-outline-secondary btn-sm rounded-circle" title="Twitter">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="btn btn-outline-secondary btn-sm rounded-circle" title="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="btn btn-outline-secondary btn-sm rounded-circle" title="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-2">
            <h6 className="fw-semibold mb-3">Learn</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/learn" className="text-decoration-none text-muted small">Modules</Link></li>
              <li className="mb-2"><Link to="/drills" className="text-decoration-none text-muted small">Virtual Drills</Link></li>
              <li className="mb-2"><Link to="/leaderboard" className="text-decoration-none text-muted small">Leaderboard</Link></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Resources</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-6 col-md-2">
            <h6 className="fw-semibold mb-3">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/emergency" className="text-decoration-none text-muted small">Emergency Tools</Link></li>
              <li className="mb-2"><Link to="/alerts" className="text-decoration-none text-muted small">Alerts</Link></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Help Center</a></li>
              <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Contact Us</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-12 col-md-4">
            <h6 className="fw-semibold mb-3">Emergency Resources</h6>
            <div className="row g-2">
              <div className="col-6">
                <div className="d-flex align-items-center gap-2 text-danger small">
                  <i className="bi bi-telephone-fill"></i>
                  <div>
                    <div className="fw-semibold">Emergency</div>
                    <div>100, 101, 102</div>
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="d-flex align-items-center gap-2 text-warning small">
                  <i className="bi bi-shield-exclamation"></i>
                  <div>
                    <div className="fw-semibold">NDRF</div>
                    <div>108</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <hr className="my-4" />
        <div className="row align-items-center">
          <div className="col-12 col-md-6">
            <div className="text-muted small">
              © {new Date().getFullYear()} D-Prep. All rights reserved. Building disaster-ready campuses across India.
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="d-flex flex-wrap gap-3 justify-content-md-end mt-2 mt-md-0">
              <a href="#" className="text-decoration-none text-muted small">Privacy Policy</a>
              <a href="#" className="text-decoration-none text-muted small">Terms of Service</a>
              <a href="#" className="text-decoration-none text-muted small">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default AppFooter;


