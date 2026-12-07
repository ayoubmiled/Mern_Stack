import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

// [S7/S8] Creation form (guarded by <ProtectedRoute> in App.jsx):
// POST /articles then SPA redirect. The author is injected server-side
// from the JWT (req.user._id) - the client NEVER sends an authorId.
export default function ArticleCreate() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [content, setContent] = useState('');
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevents the default browser reload
    if (!title.trim() || !content.trim()) return;
    try {
      await api.post('/articles', { title, category, content });
      navigate('/articles'); // the catalog re-fetches on mount
    } catch (err) {
      setErreur(err.response?.data?.message || 'Creation failed.');
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Publish a new article</h2>
      {erreur && <div className="alert-error">{erreur}</div>}
      <label>
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="A clear, short title"
          required
        />
      </label>
      <label>
        Category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="General">General</option>
          <option value="Technology">Technology</option>
          <option value="Science">Science</option>
          <option value="Sports">Sports</option>
          <option value="News">News</option>
        </select>
      </label>
      <label>
        Content
        <textarea
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your article..."
          required
        />
      </label>
      <button className="btn btn-primary" type="submit">
        Publish
      </button>
    </form>
  );
}
