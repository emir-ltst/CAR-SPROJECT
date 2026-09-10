import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <header className="site-header coastal-header">
      <style>{`
        .site-header.coastal-header {
          position: relative;
          z-index: 10;
          padding: 19px clamp(22px, 6vw, 88px);
          background: rgba(225, 241, 243, .84);
          border-bottom: 1px solid rgba(23, 54, 66, .16);
          box-shadow: 0 8px 24px rgba(36, 79, 88, .06);
          backdrop-filter: blur(14px);
        }
        .site-header.coastal-header .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #173642;
          font-size: 25px;
          letter-spacing: .02em;
        }
        .site-header.coastal-header .brand::before {
          content: '波';
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: 1px solid #e27761;
          border-radius: 50%;
          color: #e27761;
          font-size: 17px;
          font-weight: 500;
        }
        .site-header.coastal-header .brand small {
          margin-left: -4px;
          color: #66838a;
          font-size: 9px;
          letter-spacing: .1em;
        }
        .site-header.coastal-header .site-nav { gap: 8px 25px; }
        .site-header.coastal-header .site-nav a {
          position: relative;
          padding: 8px 0;
          color: #56727b;
          font-size: 11px;
          letter-spacing: .04em;
        }
        .site-header.coastal-header .site-nav a::after {
          content: '';
          position: absolute;
          right: 0;
          bottom: 2px;
          left: 0;
          height: 1px;
          background: #e27761;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform .25s ease;
        }
        .site-header.coastal-header .site-nav a:hover::after,
        .site-header.coastal-header .site-nav a.active::after { transform: scaleX(1); transform-origin: left; }
        .site-header.coastal-header .site-nav a.active,
        .site-header.coastal-header .site-nav a:hover { color: #173642; border-color: transparent; }
        @media (max-width: 700px) {
          .site-header.coastal-header { gap: 15px; }
          .site-header.coastal-header .brand { font-size: 22px; }
        }
      `}</style>
      <NavLink className="brand" to="/">
        Kanjo Garage
        <small>Japanese speed department</small>
      </NavLink>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink className={({isActive}) => isActive ? 'active' : ''} to="/">Garage</NavLink>
        <NavLink className={({isActive}) => isActive ? 'active' : ''} to="/about">About</NavLink>
        <NavLink className={({isActive}) => isActive ? 'active' : ''} to="/contact">Contact</NavLink>
        <NavLink className={({isActive}) => isActive ? 'active' : ''} to="/Reviews">Reviews</NavLink>
      </nav>
    </header>
  )
}

export default Header