import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    { title: "AI Agent Framework", category: "Machine Learning", description: "A modular framework for building autonomous agents in complex environments.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
    { title: "Glass UI Kit", category: "Web Design", description: "A high-performance React component library focused on glassmorphism and micro-interactions.", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800" },
    { title: "Real-time Analytics", category: "Data Science", description: "Interactive dashboards visualizing millions of data points with sub-second latency.", image: "https://images.unsplash.com/photo-1551288049-bbdaac8a28a1?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="App">
      {/* Navigation */}
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="container nav-content">
          <div className="logo" style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-1px' }}>
            <span className="gradient-text">Pqrq</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '120px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 1.1, marginBottom: '1.5rem' }} className="animate-fade-in">
            Engineering Future <br />
            <span className="gradient-text">Intelligence.</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem' }} className="animate-fade-in">
            Pqrq — Computer Science Student & Developer focused on creating elegant solutions to complex problems.
          </p>
          <div className="animate-fade-in" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#projects" className="glass glass-hover" style={{ padding: '1rem 2.5rem', textDecoration: 'none', color: 'white', fontWeight: 600 }}>View Projects</a>
            <a href="#contact" style={{ padding: '1rem 2.5rem', textDecoration: 'none', color: 'white', fontWeight: 600, border: '1px solid var(--border-glass)', borderRadius: '20px' }}>Contact Me</a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {projects.map((project, index) => (
            <div key={index} className="glass glass-hover" style={{ padding: '1rem', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '200px', borderRadius: '15px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <p style={{ color: 'var(--cyan)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>{project.category}</p>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{project.description}</p>
              <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem' }}>Learn More ↗</a>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container" style={{ maxWidth: '800px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="glass" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            I am currently a student at the 10th semester of my Computer Engineering degree. My passion lies at the intersection of Artificial Intelligence and high-performance Web Applications. 
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
            When I'm not coding, you'll find me researching the latest RL algorithms or building premium interface designs that push the boundaries of the web.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container" style={{ textAlign: 'center', paddingBottom: '150px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Let's <span className="gradient-text">Connect</span></h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>Always open for collaborations or interesting discussions.</p>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
          <a href="#" className="glass glass-hover" style={{ width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', textDecoration: 'none', color: 'white' }}>𝕏</a>
          <a href="#" className="glass glass-hover" style={{ width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', textDecoration: 'none', color: 'white' }}>in</a>
          <a href="#" className="glass glass-hover" style={{ width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', textDecoration: 'none', color: 'white' }}>GitHub</a>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--border-glass)' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Pqrq. Built with React & Vite.
        </p>
      </footer>
    </div>
  );
}

export default App;
