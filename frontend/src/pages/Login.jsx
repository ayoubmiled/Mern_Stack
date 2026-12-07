import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

// [S8] STEP 3 - Login page: POST /users/login -> dispatch loginSuccess -> redirect
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      // 1. Send the credentials to the Express API ([S4] route)
      const res = await api.post('/users/login', { email, password });

      // 2. Store { token, user } in Redux AND localStorage (visible in Redux DevTools)
      dispatch(
        loginSuccess({
          token: res.data.token,
          user: {
            id: res.data._id,
            name: res.data.name,
            email: res.data.email,
            role: res.data.role
          }
        })
      );

      // 3. SPA redirect - no page reload
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Invalid credentials.');
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Login</h2>
      {erreur && <div className="alert-error">{erreur}</div>}
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
          required
        />
      </label>
      <button className="btn btn-primary" type="submit">
        Sign in
      </button>
      <p>
        No account yet? <Link to="/register">Register</Link>
      </p>
    </form>
  );
}
