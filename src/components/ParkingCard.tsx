import React from 'react';
import { MapPin, Clock, Star } from 'lucide-react';
import TrustBadge from './TrustBadge';

interface ParkingCardProps {
  id: string;
  title: string;
  location: string;
  price: string;
  rating: number;
  image: string;
  trustLevel: 'Community' | 'Identity' | 'Premium';
}

const ParkingCard: React.FC<ParkingCardProps> = ({ title, location, price, rating, image, trustLevel }) => {
  return (
    <div style={{
      borderRadius: '20px',
      overflow: 'hidden',
      backgroundColor: 'white',
      boxShadow: 'var(--shadow)',
      transition: 'var(--transition)',
      cursor: 'pointer',
      border: '1px solid var(--glass-border)',
    }} className="parking-card">
      <div style={{ position: 'relative', height: '200px' }}>
        <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
          <TrustBadge level={trustLevel} />
        </div>
      </div>
      
      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{title}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#F59E0B' }}>
            <Star size={16} fill="#F59E0B" />
            <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>{rating}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.875rem' }}>
          <MapPin size={16} />
          {location}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            <Clock size={16} />
            Instant Booking
          </div>
          <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary)' }}>
            {price}<span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>/hr</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParkingCard;
