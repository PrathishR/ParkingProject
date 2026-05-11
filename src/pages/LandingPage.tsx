import React from 'react';
import Hero from '../components/Hero';
import ParkingCard from '../components/ParkingCard';
import { motion } from 'framer-motion';

const LandingPage: React.FC = () => {
  const featuredSpots = [
    {
      id: '1',
      title: 'Green Oaks Driveway',
      location: 'Hyperlocal: 2 mins from Village Square',
      price: '$5',
      rating: 4.9,
      image: '/spot1.png',
      trustLevel: 'Premium' as const,
    },
    {
      id: '2',
      title: 'The Orchard Yard',
      location: 'Hyperlocal: Near Community Center',
      price: '$3',
      rating: 4.7,
      image: '/spot2.png',
      trustLevel: 'Community' as const,
    },
    {
      id: '3',
      title: 'Safe Haven Spot',
      location: 'Hyperlocal: Residential Area A',
      price: '$4',
      rating: 4.8,
      image: '/spot1.png', // Reusing for demo
      trustLevel: 'Identity' as const,
    }
  ];

  return (
    <main>
      <Hero />
      
      <section style={{ padding: '5rem 0', backgroundColor: 'white' }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
              Trusted <span className="gradient-text">Local Spaces</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              Discover verified parking spots owned by your neighbors. Every space is vetted for safety and accessibility.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2.5rem',
          }}>
            {featuredSpots.map((spot, index) => (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ParkingCard {...spot} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--bg-primary)' }}>
        <div className="section-container" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4rem',
          flexWrap: 'wrap',
        }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Our <span className="gradient-text">Trust Protocol</span>
            </h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
              We don't just provide an app; we build infrastructure. Our multi-layered verification system ensures that every participant is a trusted member of the community.
            </p>
            
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <TrustPoint title="Community Endorsement" desc="Local residents vouch for the safety and accessibility of each space." />
              <TrustPoint title="Identity Verification" desc="Government-grade ID checks for all hosts and drivers." />
              <TrustPoint title="Secure Transactions" desc="Fully encrypted payments with built-in dispute resolution." />
            </ul>
          </div>
          <div style={{ flex: '1', minWidth: '300px', borderRadius: '30px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
            <img src="/hero.png" alt="Trust Protocol" style={{ width: '100%', height: 'auto' }} />
          </div>
        </div>
      </section>
    </main>
  );
};

const TrustPoint = ({ title, desc }: { title: string, desc: string }) => (
  <li>
    <h4 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--primary)' }}>{title}</h4>
    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{desc}</p>
  </li>
);

export default LandingPage;
