import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

// [S7] Article catalog: the 3-state asynchronous triptych (articles, loading, error)
// + [S7 Challenge 2] instant in-memory category filter
export default function ArticleList() {
  // 1. Declare the state triptych (always initialize articles with [])
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All'); // [Challenge 2]

  // 2. Trigger the HTTP GET once, on component mount ([] = run once)
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data); // Axios places the JSON payload in res.data
      } catch (err) {
        setError('Unable to reach the Express server (port 5000).');
      } finally {
        setLoading(false); // always stop the loading indicator
      }
    }
    fetchArticles();
  }, []);

  // [S7 Challenge 2] derive the category list from the fetched data
  const categories = ['All', ...new Set(articles.map((a) => a.category || 'General'))];
  const filtered =
    activeCategory === 'All'
      ? articles
      : articles.filter((a) => (a.category || 'General') === activeCategory);

  // 3. Render guards BEFORE iterating with .map()
  if (loading) return <p>Loading articles from Express...</p>;
  if (error) return <div className="alert-error">Error: {error}</div>;

  // 4. Main grid once the data has arrived
  return (
    <div>
      <div className="page-header">
        <h2>Article Catalog ({filtered.length})</h2>
        <Link to="/nouveau" className="btn btn-primary">
          + New Article
        </Link>
      </div>

      {/* [S7 Challenge 2] filter buttons - no server round-trip */}
      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={'filter-btn' + (activeCategory === cat ? ' active' : '')}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filtered.map((article) => (
          <div key={article._id} className="card">
            <span className="badge">{article.category || 'General'}</span>
            <h3>{article.title}</h3>
            <p>{article.content}</p>
            <small>By {article.author?.name || 'Unknown author'}</small>
            {/* Dynamic link matching /articles/:id */}
            <Link to={`/articles/${article._id}`}>Read detail &rarr;</Link>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p>No article in this category yet.</p>}
    </div>
  );
}
