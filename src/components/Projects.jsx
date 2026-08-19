import React from 'react';
import { Folder, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';

const CURATED_PROJECTS = [
  {
    id: 1,
    name: 'Social-Media-ROI-Calculator',
    description: 'A comprehensive tool designed to help businesses and influencers quantify the return on investment for their social media campaigns. It analyzes engagement metrics, conversion rates, and ad spend to provide actionable insights.',
    features: ['Real-time metrics analysis', 'Interactive data visualization dashboards', 'Exportable reports for stakeholders'],
    html_url: 'https://github.com/kunalrathee1/Social-Media-ROI-Calculator',
    language: 'JavaScript',
    topics: ['analytics', 'roi', 'dashboard']
  },
  {
    id: 2,
    name: 'TaskFlow',
    description: 'A full-stack MERN project management application that streamlines team collaboration. It addresses the challenges of fragmented tools by providing a unified platform for task tracking and communication.',
    features: ['JWT-based authentication', 'Interactive Kanban boards', 'Real-time comments and analytics'],
    html_url: 'https://github.com/kunalrathee1/TaskFlow1',
    homepage: 'https://task-flow1-ten.vercel.app',
    language: 'JavaScript',
    topics: ['mern', 'productivity', 'react']
  },
  {
    id: 3,
    name: 'Graph-Database-System',
    description: 'A custom-built graph database engine optimized for complex relationship queries. Designed to efficiently traverse deeply connected data and find patterns faster than traditional relational databases.',
    features: ['Optimized graph traversal algorithms', 'Custom query language parser', 'In-memory caching for high performance'],
    html_url: 'https://github.com/kunalrathee1/Graph-Database-System',
    language: 'Python',
    topics: ['database', 'algorithms', 'python']
  }
];

export default function Projects() {
  return (
    <section id="projects" className="container" style={{ padding: '6rem 2rem' }}>
      <h3 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem', fontFamily: 'monospace' }}>02.</span>
        Featured Applications
        <div style={{ height: '1px', background: 'var(--border-color)', flexGrow: 1, marginLeft: '1rem' }}></div>
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}>
        {CURATED_PROJECTS.map((project) => (
          <div key={project.id} className="glass project-card" style={{ padding: '2rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
               onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'var(--accent-color)'; }}
               onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <Folder size={40} color="var(--accent-color)" />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={project.html_url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  <GithubIcon size={20} />
                </a>
                {project.homepage && (
                  <a href={project.homepage} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = '#fff'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>

            <h4 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1rem', fontWeight: '600' }}>
              <a href={project.html_url} target="_blank" rel="noreferrer" style={{ transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.currentTarget.style.color = '#fff'}>
                {project.name}
              </a>
            </h4>
            
            <div style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1, fontSize: '0.95rem', lineHeight: 1.6 }}>
              <p style={{ marginBottom: '1rem' }}>{project.description}</p>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', color: '#ccc' }}>
                {project.features.map((feature, i) => (
                  <li key={i} style={{ marginBottom: '0.25rem' }}>{feature}</li>
                ))}
              </ul>
            </div>

            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', listStyle: 'none', color: 'var(--accent-color)', fontFamily: 'monospace', fontSize: '0.85rem' }}>
              {project.language && <li>{project.language}</li>}
              {project.topics && project.topics.map(topic => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
