import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/find" element={<div style={{ padding: '150px 2rem', textAlign: 'center' }}><h2>Find Parking Page (Coming Soon)</h2></div>} />
          <Route path="/host" element={<div style={{ padding: '150px 2rem', textAlign: 'center' }}><h2>Host Space Page (Coming Soon)</h2></div>} />
        </Routes>
        
        <footer style={{
          padding: '4rem 0',
          backgroundColor: 'var(--primary)',
          color: 'white',
          textAlign: 'center',
          marginTop: '5rem'
        }}>
          <div className="section-container">
            <h3 style={{ marginBottom: '1rem' }}>ParkTrust</h3>
            <p style={{ opacity: 0.8, fontSize: '0.875rem' }}>
              &copy; 2026 Trusted Parking Infrastructure System. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
