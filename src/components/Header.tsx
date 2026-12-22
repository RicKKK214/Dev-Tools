import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SearchBar from './SearchBar';

export default function Header() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Developer Toolbox Home">
          <span className="logo-icon" aria-hidden="true">{"<>"}</span>
          <span>DevToolbox</span>
        </Link>
        
        {pathname !== '/' && <SearchBar key={pathname} />}
        
        <nav className="header-nav" aria-label="Main navigation">
          <Link to="/guides" className="nav-text">Guides</Link>
          <Link to="/about" className="nav-text">About</Link>
          <button 
            className="theme-toggle" 
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </nav>
      </div>
    </header>
  );
}
