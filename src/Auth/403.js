import React from "react";
import "./403.css";

function LockIcon() {
  return (
    <svg
      className="forbidden__lock-icon"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15 21V16a9 9 0 0 1 18 0v5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <rect
        x="11"
        y="21"
        width="26"
        height="19"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />

      <circle cx="24" cy="30" r="2" fill="currentColor" />

      <path
        d="M24 32v3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Forbidden403() {
  const goBack = () => {
    window.history.back();
  };

  return (
    <main className="forbidden-page">
      <div className="forbidden-background" />
      <div className="forbidden-overlay" />

      <aside className="forbidden-sidebar" aria-label="Error status">
        <div className="sidebar-symbol">✳</div>

        <div className="sidebar-line" />

        <div className="sidebar-label">ACCESS / 403</div>
      </aside>

      <section className="forbidden-panel">
        <header className="forbidden-header">
          <span className="forbidden-eyebrow">RESTRICTED AREA</span>

          <span className="forbidden-status">
            <span className="status-dot" />
            403
          </span>
        </header>

        <div className="forbidden-content">
          <div className="lock-container">
            <LockIcon />
          </div>

          <p className="forbidden-kicker">You&apos;ve reached a locked door</p>

          <h1 className="forbidden-title">
            Access <em>denied.</em>
          </h1>

          <p className="forbidden-description">
            This page is outside your current permissions. If you think you
            should be here, contact the site administrator.
          </p>

          <div className="forbidden-actions">
            <a className="home-button" href="/">
              <span>Back to home</span>
              <span className="button-arrow">↗</span>
            </a>

            <button
              className="back-button"
              type="button"
              onClick={goBack}
            >
              Go back
            </button>
          </div>
        </div>

        <footer className="forbidden-footer">
          <span>ERROR CODE / 403</span>
          <span>PERMISSION REQUIRED</span>
        </footer>
      </section>
    </main>
  );
}
