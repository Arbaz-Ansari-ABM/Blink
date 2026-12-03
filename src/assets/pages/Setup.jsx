import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const setupContent = {
  app: {
    title: 'APP setup',
    label: 'ANDROID APP / SETUP GUIDE',
    description: 'Get Blink ready on your Android device. Follow the video below to install the app and set up a gentle rhythm for your screen breaks.',
    video: '/videos/demo1.mp4',
    name: 'demo1.mp4',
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
        <section className="setup-video-section" aria-label={`${content.title} video guide`}>
          <div className="setup-video-frame">
            <video controls preload="auto" playsInline muted aria-label={`${content.title} video guide`}>
              <source src={content.video} type="video/mp4" />
              Your browser does not support embedded videos.
            </video>
          </div>
          <p className="setup-video-caption"><span>VIDEO GUIDE</span><span>{content.name}</span></p>
        </section>
      </main>
    </div>
  );
}
