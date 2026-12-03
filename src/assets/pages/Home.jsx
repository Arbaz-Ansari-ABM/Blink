import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const steps = [
  ['01', 'Every 20 minutes', 'A quiet nudge arrives before your focus gets brittle.'],
  ['02', 'Look 20 feet away', 'Let the near-work soften. Find a window, a wall, a tree.'],
  ['03', 'For 20 seconds', 'Long enough to reset, short enough to keep your flow.'],
];

function EyeMark({ compact = false }) {
  return <svg className={compact ? 'eye-mark eye-mark-compact' : 'eye-mark'} viewBox="0 0 260 150" role="img" aria-label="Blink eye mark">
    <path className="eye-outline" d="M18 75C49 26 88 9 130 9s81 17 112 66c-31 49-70 66-112 66S49 124 18 75Z" />
    <ellipse className="eye-iris" cx="130" cy="75" rx="35" ry="44" />
    <circle className="eye-pupil" cx="130" cy="75" r="15" />
    <circle className="eye-highlight" cx="119" cy="62" r="5" />
    <path className="eye-scan" d="M48 111c25 18 52 27 82 27s57-9 82-27" />
  </svg>;
}

function Arrow() {
  return <svg className="arrow-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M8 2l6 6-6 6" /></svg>;
}

function PanelIcon({ type }) {
  if (type === 'phone') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M10 5h4M11 18.5h2" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="15" rx="1.5" /><path d="M2.5 8h19M7 6h.01M10 6h.01M13 6h.01" /></svg>;
}

export default function Home() {
  const year = new Date().getFullYear();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const phrases = ['look further', 'breathe slower', 'come back clearer'];

  useEffect(() => {
    const timer = window.setInterval(() => setPhraseIndex((index) => (index + 1) % phrases.length), 2800);
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('visible'));
      return () => window.clearInterval(timer);
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.14 });
    items.forEach((item) => observer.observe(item));
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, [phrases.length]);

  return <div className="blink-site">
    <header className="nav editorial-nav">
      <div className="wrap nav-inner">
        <Link to="/" className="wordmark" aria-label="Blink home">blink<span>/</span>eye comfort</Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#product">Product</a><a href="#rhythm">How it works</a><a className="nav-cta" href="#download">Get Blink <Arrow /></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero editorial-hero" id="product">
        <div className="wrap hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="rule-dot" /> Screen care, without the noise</p>
            <h1>A better rhythm<br /><em>for the hours<br />that matter.</em></h1>
            <p className="lede">Blink turns the 20-20-20 rule into a quiet ritual for people who spend their days looking closely.</p>
            <div className="actions"><a className="btn btn-primary" href="#download">Start your pause <Arrow /></a><a className="text-link" href="#rhythm">See the rhythm <Arrow /></a></div>
            <p className="trust-line"><span>LOCAL BY DEFAULT</span><i /> no accounts <i /> built for real work</p>
          </div>
          <div className="hero-instrument reveal" aria-label="Blink focus instrument">
            <div className="instrument-head"><span>BLINK / 01</span><span>FOCUS FLOW <b>READY</b></span></div>
            <div className="instrument-body"><div className="instrument-copy"><p className="eyebrow">The next kind thing</p><h2>Take your eyes<br /><strong>{phrases[phraseIndex]}.</strong></h2><p>One small distance change can bring the rest of your attention back with it.</p></div><div className="eye-stage"><EyeMark /><span className="eye-note note-one">20 MIN</span><span className="eye-note note-two">20 SEC</span></div></div>
            <div className="instrument-foot"><span>02:18 UNTIL PAUSE</span><span className="progress-line"><b /></span><span>20 / 20 / 20</span></div>
          </div>
        </div>
        <div className="hero-index">01 <span>—</span> 04</div>
      </section>

      <section className="proof-line"><div className="wrap proof-inner"><span>MADE FOR EYE COMFORT</span><span>WORKS ACROSS YOUR DAY</span><span>YOUR RHYTHM STAYS ON THIS DEVICE</span></div></section>

      <section className="purpose editorial-section reveal" aria-labelledby="purpose-title"><div className="wrap purpose-grid"><div className="section-index">02<br /><span>WHY BLINK</span></div><div><p className="eyebrow">Built with purpose / for the long haul</p><h2 id="purpose-title">Your attention is valuable.<br /><em>So is the way you use it.</em></h2><p className="section-lede">Blink was made to protect the part of the day where deep work happens. Not with alarms or guilt, but with a small, repeatable invitation to change your distance.</p><div className="principle-list">{[['Notice the moment','A quiet cue arrives before strain has to.'],['Look further','Let your gaze travel beyond the near field.'],['Return refreshed','Come back with a little more ease.']].map(([title, copy], index) => <div className="principle" key={title}><span>0{index + 1}</span><div><strong>{title}</strong><p>{copy}</p></div></div>)}</div></div></div></section>

      <section className="rhythm editorial-section" id="rhythm"><div className="wrap rhythm-grid"><div className="section-index">03<br /><span>THE METHOD</span></div><div><p className="eyebrow">The 20 / 20 / 20 rhythm</p><h2>Small pauses.<br /><em>Noticeable difference.</em></h2><p className="section-lede">A simple distance reset, repeated until it feels like part of your day.</p><div className="timeline">{steps.map(([num, title, copy]) => <div className="timeline-item reveal" key={num}><span>{num}</span><div><h3>{title}</h3><p>{copy}</p></div><b>+</b></div>)}</div></div></div></section>

      <section className="product-section editorial-section"><div className="wrap"><div className="product-heading"><div className="section-index">04<br /><span>THE TOOLS</span></div><div><p className="eyebrow">Two quiet ways to blink</p><h2>Made to disappear<br /><em>into your workflow.</em></h2></div></div><div className="product-panels"><article className="product-panel reveal"><div className="panel-meta"><span>01 / MOBILE APP</span><PanelIcon type="phone" /></div><h3>A gentle rhythm<br />in the background.</h3><p>Set your pace, choose your sound, and let the rest timer keep the day moving without pulling you out of it.</p><div className="app-ui"><div><span>Focus rhythm</span><b>20 min</b></div><div><span>Soft chime</span><i className="toggle" /></div><div><span>Long pause</span><b>5 min</b></div></div></article><article className="product-panel product-panel-light reveal"><div className="panel-meta"><span>02 / BROWSER EXTENSION</span><PanelIcon type="browser" /></div><h3>Keep the web<br />in perspective.</h3><p>A calm in-page prompt that catches you between tabs and gives your eyes a reason to wander.</p><div className="extension-ui"><span>04:18</span><strong>Time to look up</strong><small>your eyes will thank you</small></div></article></div></div></section>

      <section className="download editorial-section" id="download">
        <div className="wrap download-grid">
          <div>
            <p className="eyebrow">Make space for a pause</p>
            <h2>Start with the<br />
            <em>version that fits.</em>
            </h2>
              <p className="section-lede">Free to try, private by default, and made to stay out of your way.</p>
              </div>
              <div className="download-list"><Link className="download-row" id="app-download" to="/app-setup">
                <span><b>01</b> Mobile app <small>Android 10+</small></span>
                <Arrow />
                </Link>
                <Link className="download-row" id="extension-download" to="/extension-setup"><span><b>02</b> Browser extension <small>Chrome · Firefox · Safari</small></span><Arrow /></Link></div></div></section>
    </main>

    <footer><div className="wrap footer-inner"><div className="footer-brand"><div className="footer-logo-lockup"><img src="/blink-logo-art.png" alt="Blink eye logo" /><span className="wordmark">blink</span></div><p>A little pause for brighter days.<br />Better habits, happier eyes.</p></div><div className="footer-nav"><div><strong>Explore</strong><a href="#product">Product</a><a href="#rhythm">How it works</a><a href="https://github.com/Arbaz-Ansari-ABM/Blink" target="_blank" rel="noreferrer">Github</a></div><div><strong>Elsewhere</strong><a href="https://www.instagram.com/blink.20.20.20/" target="_blank" rel="noreferrer">Instagram</a><a href="mailto:arbazahmadansari03@gmail.com?subject=Blink%20Support">Contact Us</a></div><div><strong>Legal</strong><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-of-service">Terms of Service</Link><Link to="/disclaimer">Disclaimer</Link></div></div></div><div className="wrap footer-bottom"><span>© {year} Blink Eye Comfort</span><span>Designed for a kinder screen day</span></div></footer>
  </div>;
}
