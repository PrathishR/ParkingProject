import React from 'react';
import { ShieldCheck, MapPin, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1100px',
      height: '70px',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      zIndex: 1000,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <ShieldCheck color="var(--primary)" size={32} />
        <span style={{ 
          fontSize: '1.25rem', 
          fontWeight: 700, 
          color: 'var(--primary)',
          letterSpacing: '-0.5px'
        }}>
          ParkTrust
        </span>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <div className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
          <Link to="/" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Mission</Link>
          <Link to="/find" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Find Parking</Link>
          <Link to="/host" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Host Space</Link>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <User size={18} />
          Join Platform
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
