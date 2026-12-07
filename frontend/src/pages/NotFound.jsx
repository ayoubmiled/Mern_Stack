import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

// [S7] 404 fallback for the path="*" route + [S7 Challenge 3] history back button
export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound">
      <h1>404</h1>
      <p>This route does not exist in the SPA.</p>
      <button className="btn btn-small" onClick={() => navigate(-1)}>
        &larr; Go back
      </button>
      <Link to="/" className="nav-link">
        Home
      </Link>
    </div>
  );
}
