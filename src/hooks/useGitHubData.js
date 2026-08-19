import { useState, useEffect } from 'react';

export function useGitHubData(username) {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
        if (!response.ok) {
          throw new Error('Failed to fetch GitHub data');
        }
        const data = await response.json();
        
        // Filter out forks and profile READMEs
        const filteredProjects = data.filter(repo => !repo.fork && repo.name !== username);
        
        // Extract unique languages
        const languageSet = new Set();
        filteredProjects.forEach(repo => {
          if (repo.language) {
            languageSet.add(repo.language);
          }
        });
        
        // Convert to array and sort
        const extractedSkills = Array.from(languageSet).sort();
        
        setProjects(filteredProjects);
        setSkills(extractedSkills);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching GitHub data:", err);
        setError(err.message);
        setLoading(false);
      }
    }

    fetchData();
  }, [username]);

  return { projects, skills, loading, error };
}
