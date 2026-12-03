import React from 'react';
import { Link } from 'react-router-dom';

export default function PageFooter() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link to="/" className="footer-logo-lockup">
              <img src="/blink-logo-art.png" alt="Blink eye logo" />
              <span className="wordmark">blink</span>
            </Link>
            <div className="footer-statement">
              A little pause for brighter days.<br />
              Better habits, happier eyes.
            </div>
          </div>
          <div className="footer-nav">
            <div className="footer-col">
              <strong>Explore</strong>
              <Link to="/#product">Product</Link>
              <Link to="/#rhythm">How it works</Link>
              <a href="https://github.com/Arbaz-Ansari-ABM" target="_blank" rel="noreferrer">
                Github
              </a>
            </div>
            <div className="footer-col">
              <strong>Elsewhere</strong>
              <Link to="/#download">Instagram</Link>
              <Link to="/#download">X</Link>
              <a href="mailto:arbazahmadansari03@gmail.com?subject=Blink%20Support">
                Contact Us
              </a>
            </div>
            <div className="footer-col">
              <strong>Fine print</strong>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-of-service">Terms of Service</Link>
              <Link to="/disclaimer">Disclaimer</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Blink Eye Comfort</span>
          <span>
            Designed for a kinder screen day
          </span>
        </div>
      </div>
    </footer>
  );
}
