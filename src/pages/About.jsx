import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { BookOpen, Users, Compass, Shield } from 'lucide-react';

export default function About() {
  const teamMembers = [
    { name: "Julian Archer", role: "Co-Founder & CEO", desc: "A visionary publisher with 15 years in the tech-literature field, dedicated to making tech education accessible.", initials: "JA" },
    { name: "Sophia Martinez", role: "Chief Editor", desc: "Formulates content curricula and coordinates peer reviews to ensure top-notch conceptual accuracy.", initials: "SM" },
    { name: "Kenji Sato", role: "Lead Curator", desc: "Acquires distribution agreements for rare technical manuscripts and programming manuals.", initials: "KS" }
  ];

  return (
    <div className="about-page container section-padding animate-fade-in" style={{ marginTop: '80px' }}>
      <Breadcrumb paths={[{ name: 'About Us', url: '/about' }]} />

      {/* Header story */}
      <section style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Our Story</h1>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
          Founded in 2024, PageTurn Bookstore was created by software developers who were frustrated by how difficult it was to source high-quality, up-to-date physical reference textbooks. What started as a tiny mailing list of programming recommendations has blossomed into a global catalog of elite tech manuals, business manifestos, and cognitive psychology bestsellers.
        </p>
      </section>

      {/* Mission / Vision Cards */}
      <section 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2.0rem',
          marginBottom: '5rem'
        }}
      >
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justify: 'center', width: '48px', height: '48px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', borderRadius: '50%', marginBottom: '1.25rem' }}>
            <Compass size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>Our Mission</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            To supply professionals, engineers, and creators with standard-defining physical literature, optimizing continuous skills cultivation.
          </p>
        </div>

        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justify: 'center', width: '48px', height: '48px', backgroundColor: 'var(--accent-light)', color: 'var(--accent-color)', borderRadius: '50%', marginBottom: '1.25rem' }}>
            <BookOpen size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>Our Vision</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            To establish the ultimate global digital-to-door physical repository of programming, computer science, and personal-improvement knowledge resources.
          </p>
        </div>

        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justify: 'center', width: '48px', height: '48px', backgroundColor: 'var(--secondary-light)', color: 'var(--secondary-color)', borderRadius: '50%', marginBottom: '1.25rem' }}>
            <Shield size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>Our Core Value</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            Quality peer validation. We reject bloated manuals, listing only highly-regarded publications verified by verified professionals.
          </p>
        </div>
      </section>

      {/* Team grid */}
      <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, textAlign: 'center', marginBottom: '3rem' }}>The Leadership Team</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {teamMembers.map((member, i) => (
            <div 
              key={i} 
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                padding: '2rem',
                textAlign: 'center',
                boxShadow: 'var(--shadow-sm)',
                transition: 'var(--transition-normal)'
              }}
              className="team-card"
            >
              <div 
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                  color: 'white',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.25rem auto',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                {member.initials}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.25rem' }}>{member.name}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '1rem' }}>{member.role}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{member.desc}</p>
            </div>
          ))}
        </div>
      </section>
      
      <style>{`
        .team-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-color);
        }
        @media (max-width: 768px) {
          section[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
