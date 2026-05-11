import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Share2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      paddingTop: '80px',
      overflow: 'hidden',
    }}>
      {/* Background with overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url("/hero.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -1,
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(248, 250, 252, 0.8) 0%, rgba(248, 250, 252, 0.2) 100%)',
        }} />
      </div>

      <div className="section-container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            borderRadius: '100px',
            backgroundColor: 'rgba(6, 78, 59, 0.1)',
            color: 'var(--primary)',
            fontSize: '0.875rem',
            fontWeight: 600,
            marginBottom: '1.5rem',
            border: '1px solid rgba(6, 78, 59, 0.2)',
          }}>
            <ShieldCheck size={16} />
            Trusted Parking Infrastructure
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            maxWidth: '900px',
            marginInline: 'auto',
          }}>
            Converting Unused <span className="gradient-text">Private Space</span> Into Shared Value
          </h1>

          <p style={{
            fontSize: '1.25rem',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
            fontWeight: 400,
          }}>
            A peer-to-peer platform solving urban parking crises by connecting homeowners with drivers in hyperlocal communities.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Find a Space
            </button>
            <button className="btn-secondary" style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              borderRadius: '8px',
              border: '2px solid var(--primary)',
              color: 'var(--primary)',
              fontWeight: 600,
              backgroundColor: 'transparent',
              cursor: 'pointer',
            }}>
              List Your Driveway
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={{
            marginTop: '4rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            flexWrap: 'wrap',
          }}
        >
          <FeatureItem icon={<MapPin size={24} />} title="Hyperlocal" desc="Village-focused access" />
          <FeatureItem icon={<ShieldCheck size={24} />} title="Trust-Based" desc="Community verified" />
          <FeatureItem icon={<Share2 size={24} />} title="Shared Economy" desc="Earn from unused space" />
        </motion.div>
      </div>
    </section>
  );
};

const FeatureItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
    <div style={{
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      backgroundColor: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--primary)',
      boxShadow: 'var(--shadow)',
    }}>
      {icon}
    </div>
    <div>
      <div style={{ fontWeight: 700, fontSize: '1rem' }}>{title}</div>
      <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{desc}</div>
    </div>
  </div>
);

export default Hero;
