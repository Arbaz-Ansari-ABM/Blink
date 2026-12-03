import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const setupContent = {
  app: {
    title: 'APP setup',
    label: 'ANDROID APP / SETUP GUIDE',
    description: 'Get Blink ready on your Android device. Follow the video below to install the app and set up a gentle rhythm for your screen breaks.',
    video: '/videos/demo1.mp4',
    name: 'Blink',
    downloadHref: '/Download/blink.apk',
    downloadLabel: 'Download Android app',
  },
  extension: {
    title: 'Extension setup',
    label: 'BROWSER EXTENSION / SETUP GUIDE',
    description: 'Add Blink to your browser and keep a quiet eye-comfort reminder close by while you work. Follow the video below to get started.',
    video: '/videos/demo2.mp4',
    name: 'demo2.mp4',
    downloadHref: '/Download/blink-extension.zip',
    downloadLabel: 'Download browser extension',
  },
};

export default function Setup({ type }) {
  const content = setupContent[type] ?? setupContent.app;

  return (
    <div className="blink-site setup-page">
      <PageHeader currentTitle={content.title} currentSection="Setup" />
      <main className="setup-main">
        <div className="setup-intro">
          <p className="eyebrow"><span className="rule-dot" />{content.label}</p>
          <h1>{content.title}</h1>
          <p className="setup-description">{content.description}</p>
          <div className="setup-intro-actions">
            {content.downloadHref && (
              <a className="setup-download-link" href={content.downloadHref} download>
                {content.downloadLabel}<span aria-hidden="true">↓</span>
              </a>
            )}
            <Link className="setup-back-link" to="/">Back to Blink <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        {type === 'app' ? (
          <section className="setup-coming-soon-section" aria-label={`${content.title} coming soon`}>
            <div className="setup-coming-soon-card">
              <div className="play-store-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C10.9 2 9.81 2.26 8.84 2.68C7.61 3.2 6.54 3.88 5.66 4.73C4.78 5.57 4.11 6.6 3.69 7.74C3.27 8.87 3.1 10.15 3.19 11.46C3.28 12.77 3.62 14.03 4.19 15.17C4.76 16.3 5.53 17.23 6.45 17.92C7.37 18.62 8.4 19.04 9.46 19.13C10.51 19.22 11.58 18.97 12.59 18.4C13.6 17.82 14.44 16.92 15.05 15.8C15.67 14.67 16.04 13.39 16.15 12.08C16.27 10.77 16.12 9.45 15.72 8.2C15.31 6.94 14.67 5.8 13.82 4.85C12.96 3.89 11.9 3.17 10.7 2.72C10.3 2.53 9.9 2.38 12 2Z" fill="#008BFA"/>
                  <path d="M12 22C13.1 22 14.19 21.74 15.16 21.32C16.39 20.8 17.46 20.12 18.34 19.27C19.22 18.43 19.89 17.4 20.31 16.26C20.73 15.13 20.9 13.85 20.81 12.54C20.72 11.23 20.38 9.97 19.81 8.83C19.24 7.7 18.47 6.77 17.55 6.08C16.63 5.38 15.6 4.96 14.54 4.87C13.49 4.78 12.42 5.03 11.41 5.6C10.4 6.18 9.56 7.08 8.95 8.2C8.33 9.33 7.96 10.61 7.85 11.92C7.73 13.23 7.88 14.55 8.28 15.8C8.69 17.06 9.33 18.2 10.18 19.15C11.04 20.11 12.1 20.83 13.3 21.28C13.7 21.47 14.1 21.62 12 22Z" fill="#00A02E"/>
                  <path d="M12 2C14.1 2 15.19 2.26 16.16 2.68C17.39 3.2 18.46 3.88 19.34 4.73C20.22 5.57 20.89 6.6 21.31 7.74C21.73 8.87 21.9 10.15 21.81 11.46C21.72 12.77 21.38 14.03 20.81 15.17C20.24 16.3 19.47 17.23 18.55 17.92C17.63 18.62 16.6 19.04 15.54 19.13C14.49 19.22 13.42 18.97 12.41 18.4C11.4 17.82 10.56 16.92 9.95 15.8C9.33 14.67 8.96 13.39 8.85 12.08C8.73 10.77 8.88 9.45 9.28 8.2C9.69 6.94 10.33 5.8 11.18 4.85C12.04 3.89 13.1 3.17 14.3 2.72C14.7 2.53 15.1 2.38 12 2Z" fill="#CD4922"/>
                  <path d="M12 22C9.9 22 8.81 21.74 7.84 21.32C6.61 20.8 5.54 20.12 4.66 19.27C3.78 18.43 3.11 17.4 2.69 16.26C2.27 15.13 2.1 13.85 2.19 12.54C2.28 11.23 2.62 9.97 3.19 8.83C3.76 7.7 4.53 6.77 5.45 6.08C6.37 5.38 7.4 4.96 8.46 4.87C9.51 4.78 10.58 5.03 11.59 5.6C12.6 6.18 13.44 7.08 14.05 8.2C14.67 9.33 15.04 10.61 15.15 11.92C15.27 13.23 15.12 14.55 14.72 15.8C14.31 17.06 13.67 18.2 12.82 19.15C11.96 20.11 10.9 20.83 9.7 21.28C9.3 21.47 8.9 21.62 12 22Z" fill="#7542B8"/>
                </svg>
              </div>
              <h3 className="coming-soon-title">Coming Soon</h3>
              <p className="coming-soon-text">Play Store app is under development.</p>
              <p className="coming-soon-sub">Stay tuned for the launch.</p>
            </div>
          </section>
        ) : (
          <section className="setup-video-section" aria-label={`${content.title} video guide`}>
            <div className="setup-video-frame">
              <video controls preload="auto" playsInline muted aria-label={`${content.title} video guide`}>
                <source src={content.video} type="video/mp4" />
                Your browser does not support embedded videos.
              </video>
            </div>
            <p className="setup-video-caption"><span>VIDEO GUIDE</span><span>{content.name}</span></p>
          </section>
        )}
      </main>
    </div>
  );
}
