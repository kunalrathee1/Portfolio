import React from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  return (
    <section className="container animate-fade-in" style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
      
      {/* Background glow effects */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'var(--accent-glow)', filter: 'blur(100px)', borderRadius: '50%', zIndex: -1 }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '250px', height: '250px', background: 'rgba(168, 85, 247, 0.4)', filter: 'blur(100px)', borderRadius: '50%', zIndex: -1 }}></div>

      <div style={{ maxWidth: '800px' }}>
        <p style={{ color: 'var(--accent-color)', fontWeight: '600', letterSpacing: '2px', marginBottom: '1rem', textTransform: 'uppercase' }} className="animate-fade-in">
          Hello, my name is
        </p>
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: '800', lineHeight: 1.1, marginBottom: '1rem', color: '#fff' }} className="animate-fade-in delay-100">
          Kunal Rathee.
        </h1>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: '700', lineHeight: 1.1, color: 'var(--text-secondary)', marginBottom: '2rem' }} className="animate-fade-in delay-200">
          I build things for the web.
        </h2>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '3rem', lineHeight: 1.8 }} className="animate-fade-in delay-300">
          I am a software engineer specializing in building exceptional digital experiences. I architect scalable backend systems and craft responsive, modern frontend interfaces. Passionate about solving complex problems through clean code.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }} className="animate-fade-in delay-300">
          <a href="mailto:kunalrathee11111@gmail.com" className="glass" style={{ padding: '1rem 2rem', borderRadius: '8px', color: '#fff', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s ease' }}
             onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-color)'; e.currentTarget.style.borderColor = 'var(--accent-color)'; }}
             onMouseOut={(e) => { e.currentTarget.style.background = 'var(--glass-bg)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
            <Mail size={20} />
            Get In Touch
          </a>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="https://github.com/kunalrathee1" target="_blank" rel="noreferrer" style={{ padding: '1rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', transition: 'color 0.3s ease' }}
               onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
               onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
              <GithubIcon size={24} />
            </a>
            <a href="https://www.linkedin.com/in/kunal-rathee-796247320/" target="_blank" rel="noreferrer" style={{ padding: '1rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', transition: 'color 0.3s ease' }}
               onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
               onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}>
              <LinkedinIcon size={24} />
            </a>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', animation: 'bounce 2s infinite' }}>
        <ChevronDown size={32} color="var(--text-secondary)" />
      </div>
      
      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
          40% { transform: translateY(-20px) translateX(-50%); }
          60% { transform: translateY(-10px) translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
