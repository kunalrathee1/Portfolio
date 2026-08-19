import React from 'react';
import { useGitHubData } from './hooks/useGitHubData';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import './index.css';

function App() {
  const { projects, skills, loading, error } = useGitHubData('kunalrathee1');

  return (
    <div className="App">
      <Hero />
      <About />
      <Skills skills={skills} loading={loading} />
      <Projects projects={projects} loading={loading} error={error} />
      <Footer />
    </div>
  );
}

export default App;
