import React from 'react';
import { Code2, Terminal, Database, Layout } from 'lucide-react';

export default function Skills({ skills, loading }) {
  if (loading) return null;

  return (
    <section id="skills" className="container" style={{ padding: '6rem 2rem' }}>
      <h3 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem', fontFamily: 'monospace' }}>01.</span>
        Skills & Technologies
        <div style={{ height: '1px', background: 'var(--border-color)', flexGrow: 1, marginLeft: '1rem' }}></div>
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {/* Core Skills extracted from GitHub */}
        <div className="glass" style={{ padding: '2rem', borderRadius: '16px', transition: 'transform 0.3s ease' }}
             onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
             onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}><Code2 size={32} /></div>
          <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#fff' }}>Languages</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {skills.map((skill, index) => (
              <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>▹</span> {skill}
              </li>
            ))}
            {skills.length === 0 && <li style={{ color: 'var(--text-secondary)' }}>Loading...</li>}
          </ul>
        </div>

        {/* Placeholder Categories to make it look full */}
        <div className="glass" style={{ padding: '2rem', borderRadius: '16px', transition: 'transform 0.3s ease' }}
             onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
             onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ marginBottom: '1.5rem', color: '#a855f7' }}><Layout size={32} /></div>
          <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#fff' }}>Frontend</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
             <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>▹</span> React & Vite</li>
             <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>▹</span> HTML/CSS/JS</li>
             <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>▹</span> UI/UX Design</li>
          </ul>
        </div>

        <div className="glass" style={{ padding: '2rem', borderRadius: '16px', transition: 'transform 0.3s ease' }}
             onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
             onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ marginBottom: '1.5rem', color: '#22c55e' }}><Terminal size={32} /></div>
          <h4 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#fff' }}>Backend & Tools</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
             <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>▹</span> Node.js</li>
             <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>▹</span> Git & GitHub</li>
             <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}>▹</span> AWS (Learning)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
