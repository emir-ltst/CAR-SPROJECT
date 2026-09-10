import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="site-footer">
      <style>{`
        .site-footer {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 28px clamp(22px, 6vw, 88px);
          background: #173642;
          color: #c7dfe0;
          border-top: 1px solid rgba(255,255,255,.16);
        }
        .footer-brand { display: flex; flex-direction: column; gap: 4px; }
        .footer-brand a { color: #edf6f4; font-size: 25px; font-weight: 800; letter-spacing: .04em; }
        .footer-brand span, .site-footer p, .footer-mark { margin: 0; color: #9fbdc1; font: 10px 'Space Mono', monospace; letter-spacing: .08em; text-transform: uppercase; }
        .site-footer p { text-align: center; text-transform: none; }
        .footer-mark { color: #e27761; }
        @media (max-width: 650px) {
          .site-footer { align-items: flex-start; flex-direction: column; }
          .site-footer p { text-align: left; }
        }
      `}</style>
      <div className="footer-brand">
        <NavLink to="/">KANJO GARAGE</NavLink>
        <span>Japanese speed department</span>
      </div>
      <p>Cars, coastlines and stories worth driving for.</p>
      <span className="footer-mark">海 / 2028888</span>
    </footer>
  )
}

export default Footer
