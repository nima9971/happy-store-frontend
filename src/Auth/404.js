// import React from "react";
// import "./404.css";

// function CompassIcon() {
//   return (
//     <svg
//       className="not-found__compass"
//       viewBox="0 0 48 48"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//     >
//       <circle
//         cx="24"
//         cy="24"
//         r="16"
//         stroke="currentColor"
//         strokeWidth="1.5"
//       />

//       <path
//         d="M29.7 18.3 26.4 26.4l-8.1 3.3 3.3-8.1 8.1-3.3Z"
//         stroke="currentColor"
//         strokeWidth="1.5"
//         strokeLinejoin="round"
//       />

//       <path
//         d="M24 8v3M24 37v3M8 24h3M37 24h3"
//         stroke="currentColor"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//       />

//       <circle cx="24" cy="24" r="1.5" fill="currentColor" />
//     </svg>
//   );
// }

// export default function NotFound404() {
//   const goBack = () => {
//     window.history.back();
//   };

//   return (
//     <main className="not-found-page">
//       <div className="not-found-background" />
//       <div className="not-found-overlay" />

//       <aside className="not-found-sidebar" aria-label="Error status">
//         <div className="not-found-sidebar-symbol">✳</div>

//         <div className="not-found-sidebar-line" />

//         <div className="not-found-sidebar-label">SYSTEM / 404</div>
//       </aside>

//       <section className="not-found-panel">
//         <header className="not-found-header">
//           <span className="not-found-eyebrow">PAGE NOT FOUND</span>

//           <span className="not-found-status">
//             <span className="not-found-status-dot" />
//             404
//           </span>
//         </header>

//         <div className="not-found-content">
//           <div className="not-found-icon-container">
//             <CompassIcon />
//           </div>

//           <p className="not-found-kicker">The path seems to have changed</p>

//           <h1 className="not-found-title">
//             Lost <em>somewhere.</em>
//           </h1>

//           <p className="not-found-description">
//             We couldn&apos;t find the page you were looking for. It may have
//             been moved, renamed, or no longer exists.
//           </p>

//           <div className="not-found-actions">
//             <a className="not-found-home-button" href="/">
//               <span>Back to home</span>
//               <span className="not-found-button-arrow">↗</span>
//             </a>

//             <button
//               className="not-found-back-button"
//               type="button"
//               onClick={goBack}
//             >
//               Go back
//             </button>
//           </div>
//         </div>

//         <footer className="not-found-footer">
//           <span>ERROR CODE / 404</span>
//           <span>ROUTE NOT FOUND</span>
//         </footer>
//       </section>
//     </main>
//   );
// }


import { Link } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons"

import "./404.css"

export default function NotFound() {
    return (
        <div className="nf-page">
            {/* background layers */}
            <div className="nf-bg-grid" />
            <div className="nf-bg-glow nf-glow-blue" />
            <div className="nf-bg-glow nf-glow-red" />
            <div className="nf-bg-vignette" />

            <div className="nf-card">
                <div className="nf-code">404</div>

                <h1 className="nf-title">Lost in the void</h1>

                <p className="nf-desc">
                    The page you're looking for doesn't exist — or it packed up
                    and moved somewhere nicer.
                </p>

                <div className="nf-actions">
                    <Link to="/" className="nf-btn nf-btn-primary">
                        <span>Back Home</span>
                        <div className="nf-arrow-circle">
                            <FontAwesomeIcon icon={faArrowLeft} />
                        </div>
                    </Link>

                    <Link to="/products" className="nf-btn nf-btn-ghost">
                        <span>Browse Products</span>
                        <div className="nf-arrow-circle">
                            <FontAwesomeIcon icon={faArrowRight} />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}