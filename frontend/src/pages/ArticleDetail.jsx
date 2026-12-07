import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

// [S7] Detail page: useParams() reads :id, useEffect fetches the article
// [S7 Challenge 1] Delete button calling api.delete() + SPA redirect
// [S8 Challenge 1] the Delete button renders ONLY for a signed-in user
export default function ArticleDetail() {
  const { id } = useParams(); // /articles/665a... -> id = "665a..."
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user); // [S8]
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`); // targeted GET
        setArticle(res.data);
      } catch (err) {
        setError('Article not found.');
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]); // re-runs whenever the URL id changes

  const handleDelete = async () => {
    try {
      await api.delete(`/articles/${id}`); // [S7 Challenge 1]
      navigate('/articles'); // redirect to the refreshed catalog
    } catch (err) {
      // 403 if the connected user is not the author / admin (server-side check)
      alert(err.response?.data?.message || 'Delete failed.');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error || !article) return <p>Article not found.</p>;

  return (
    <article className="detail-card">
      <span className="badge">{article.category || 'General'}</span>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
      <p className="muted">
        By {article.author?.name || 'Unknown author'} -{' '}
        {new Date(article.createdAt).toLocaleDateString()}
      </p>
      <div className="detail-actions">
        <Link to="/articles">&larr; Back to list</Link>
        {/* [S8 Challenge 1] conditional rendering from the Redux session.
            The backend STILL enforces ownership (403 for non-authors). */}
        {user && (
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete (JWT)
          </button>
        )}
      </div>
    </article>
  );
}
