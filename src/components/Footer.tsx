import { Link } from 'react-router-dom';
import { CATEGORIES } from '../config/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-section">
          <h4>Tools</h4>
          <Link to="/json-formatter">JSON Formatter</Link>
          <Link to="/json-validator">JSON Validator</Link>
          <Link to="/base64-encoder">Base64 Encoder</Link>
          <Link to="/jwt-decoder">JWT Decoder</Link>
          <Link to="/uuid-generator">UUID Generator</Link>
          <Link to="/regex-tester">Regex Tester</Link>
        </div>
        
        <div className="footer-section">
          <h4>Categories</h4>
          {CATEGORIES.slice(0, 6).map(cat => (
            <Link key={cat.id} to={`/?category=${cat.id}`}>{cat.name}</Link>
          ))}
        </div>
        
        <div className="footer-section">
          <h4>Resources</h4>
          <Link to="/guides">Developer Guides</Link>
          <Link to="/http-status-codes">HTTP Status Codes</Link>
          <Link to="/mime-type-lookup">MIME Type Lookup</Link>
          <Link to="/timestamp-converter">Timestamp Converter</Link>
        </div>
        
        <div className="footer-section">
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Developer Toolbox. Free tools for developers.</p>
        <p style={{ marginTop: '0.5rem' }}>All tools process data locally in your browser. Your privacy is protected.</p>
      </div>
    </footer>
  );
}
