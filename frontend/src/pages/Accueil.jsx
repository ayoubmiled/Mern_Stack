import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

// [S7] Home page (index route "/") rendered inside the persistent layout
export default function Accueil() {
  const user = useSelector((s) => s.auth.user); // [S8] session state

  return (
    <section>
      <div className="hero">
        <h1>MERN Full-Stack Portal</h1>
        <p>
          Express + MongoDB Atlas + JWT REST API (Sessions 1-4) connected to a
          React 18 + Redux Toolkit + React Router SPA (Sessions 5-8).
        </p>
        {user ? (
          <p className="hero-welcome">
            Welcome back, <strong>{user.name}</strong> (role: {user.role})
          </p>
        ) : (
          <p className="hero-welcome">
            You are browsing as a guest. <Link to="/login">Login</Link> or{' '}
            <Link to="/register">register</Link> to publish articles.
          </p>
        )}
      </div>

      <div className="card-grid">
        <div className="card">
          <span className="badge">Sessions 3-4 + 7-8</span>
          <h3>Articles (Real API)</h3>
          <p>
            Live CRUD on MongoDB Atlas through the secured Express API. Writing
            requires a JWT; ownership is enforced server-side.
          </p>
          <Link to="/articles">Browse the catalog &rarr;</Link>
        </div>
        <div className="card">
          <span className="badge">Session 6</span>
          <h3>TechStore (Redux Toolkit)</h3>
          <p>
            Cart slice with Immer, useSelector / useDispatch, localStorage
            persistence, promo code POLY2027 and toast notifications.
          </p>
          <Link to="/shop">Open the shop &rarr;</Link>
        </div>
        <div className="card">
          <span className="badge">Session 5</span>
          <h3>Counter (Hooks)</h3>
          <p>
            useState immutability rules, useEffect side effects with cleanup,
            keyboard control and full persistence across F5 refreshes.
          </p>
          <Link to="/counter">Try the counter &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
