import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h4 style={{color:'var(--primary)'}}>SmartRide</h4>
          <p className="muted">Reliable shared rides — safe, affordable, sustainable.</p>
        </div>

        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/#about-us">About</a></li>
            <li><a href="/signup">Sign Up</a></li>
          </ul>
        </div>

        <div>
          <h5>Contact</h5>
          <p className="muted">support@smartride.example</p>
        </div>
      </div>
      <div className="container" style={{textAlign: 'center', paddingTop: '1.5rem'}}>
        <small className="muted">&copy; {new Date().getFullYear()} SmartRide. All rights reserved.</small>
      </div>
    </footer>
  );
};

export default Footer;
