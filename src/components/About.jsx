import React from 'react';
import { Target, Lightbulb, Zap, Code } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="container" style={{ padding: '6rem 2rem' }}>
      <h3 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem', fontFamily: 'monospace' }}>01.</span>
        About Me
        <div style={{ height: '1px', background: 'var(--border-color)', flexGrow: 1, marginLeft: '1rem' }}></div>
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem' }}>
        <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '1.5rem' }}>
            Hello! My name is Kunal and I enjoy creating things that live on the internet. My interest in web development started when I realized the limitless potential of turning complex ideas into intuitive, scalable software. Whether it's a dynamic user interface or a robust backend API, I am deeply passionate about the entire architecture of an application.
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            Over the years, I've dedicated myself to mastering modern technologies like React, Node.js, and Python. I thrive in environments where I can tackle challenging problems, optimize system performance, and architect solutions from the ground up. I am constantly learning and adapting to the fast-paced world of technology, ensuring my skills are sharp and my methods are current.
          </p>
          <p>
            When I'm not at the computer, I'm usually exploring new tech trends, reading up on system design, or collaborating with peers on open-source projects. My goal is to always build products that provide real, tangible value to users.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          
          <div className="glass" style={{ padding: '2rem', borderRadius: '16px', textAlign: 'center', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: 'var(--accent-color)' }}>
              <Target size={40} />
            </div>
            <h4 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Problem Solver</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Breaking down complex challenges into elegant, manageable solutions.</p>
          </div>

          <div className="glass" style={{ padding: '2rem', borderRadius: '16px', textAlign: 'center', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: '#a855f7' }}>
              <Lightbulb size={40} />
            </div>
            <h4 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Innovative</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Continuously learning and applying the latest technologies to stay ahead.</p>
          </div>

          <div className="glass" style={{ padding: '2rem', borderRadius: '16px', textAlign: 'center', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: '#22c55e' }}>
              <Zap size={40} />
            </div>
            <h4 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Performance</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Architecting systems with a focus on speed, efficiency, and scalability.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
