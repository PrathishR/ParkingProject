import React from 'react';
import { ShieldCheck, Star } from 'lucide-react';

interface TrustBadgeProps {
  level: 'Community' | 'Identity' | 'Premium';
}

const TrustBadge: React.FC<TrustBadgeProps> = ({ level }) => {
  const colors = {
    Community: { bg: '#ECFDF5', text: '#065F46', border: '#10B981' },
    Identity: { bg: '#EFF6FF', text: '#1E40AF', border: '#3B82F6' },
    Premium: { bg: '#FFFBEB', text: '#92400E', border: '#F59E0B' },
  };

  const current = colors[level];

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.35rem',
      padding: '0.25rem 0.75rem',
      borderRadius: '100px',
      backgroundColor: current.bg,
      color: current.text,
      fontSize: '0.75rem',
      fontWeight: 700,
      border: `1px solid ${current.border}44`,
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      <ShieldCheck size={14} />
      {level} Verified
    </div>
  );
};

export default TrustBadge;
