import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

// [S8 Challenge 3] Register a new author, auto-login right after, then publish.
// The server ([S4 Exercise 2]) FORCES role='user' on public registration.
export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/users/register', {
        name,
        email,
        password,
        age: age ? parseInt(age, 10) : undefined
      });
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
      navigate('/articles');
    } catch (err) {
      // e.g. 409 "Cet email est deja utilise" or 400 validation error
      setErreur(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Create an account</h2>
      {erreur && <div className="alert-error">{erreur}</div>}
      <label>
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
        />
      </label>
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
        Password (min 6 chars)
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />
      </label>
      <label>
        Age (optional)
        <input
          type="number"
          min={4}
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </label>
      <button className="btn btn-primary" type="submit">
        Register
      </button>
      <p>
        Already registered? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}
