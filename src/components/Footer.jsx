import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  return (
    <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)', marginTop: '4rem', borderTop: '1px solid var(--border-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
        <a href="https://github.com/kunalrathee1" target="_blank" rel="noreferrer" style={{ transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
          <GithubIcon size={20} />
        </a>
        <a href="https://www.linkedin.com/in/kunal-rathee-796247320/" target="_blank" rel="noreferrer" style={{ transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
          <LinkedinIcon size={20} />
        </a>
        <a href="mailto:kunalrathee11111@gmail.com" style={{ transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
          <Mail size={20} />
        </a>
      </div>
      <p style={{ fontSize: '0.9rem' }}>
        Built with React & Vite by <span style={{ color: 'var(--accent-color)' }}>Kunal Rathee</span>
      </p>
    </footer>
  );
}
