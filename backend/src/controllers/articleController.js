const Article = require('../models/articleModel');

// [S3/S4] GET /api/articles - public catalog with the author populated
const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate('author', 'name email role');
    res.status(200).json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// [S4 Exercise 2 - point 2] GET /api/articles/my-articles
// Returns ONLY the articles of the connected user (author = req.user._id)
const getMyArticles = async (req, res) => {
  try {
    const articles = await Article.find({ author: req.user._id }).populate(
      'author',
      'name email role'
    );
    res.status(200).json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// [S3/S4] GET /api/articles/:id - single article + populated author
const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate(
      'author',
      'name email role'
    );
    if (!article) {
      return res.status(404).json({ message: 'Article non trouve' });
    }
    res.status(200).json(article);
  } catch (err) {
    if (err.name === 'CastError') {
      // [S3 Exercise 2] malformed ObjectId -> clean 400 instead of 500
      return res
        .status(400)
        .json({ message: 'Invalid resource identifier (ObjectId expected)' });
    }
    res.status(500).json({ message: err.message });
  }
};

// [S4] POST /api/articles - protected creation
// SECURITY: the author is extracted from the VERIFIED token (req.user._id),
// NEVER from req.body -> identity spoofing is impossible.
const createArticle = async (req, res) => {
  try {
    const { title, content, category } = req.body;
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: 'Titre et contenu obligatoires' });
    }
    const newArticle = await Article.create({
      title,
      content,
      category: category || 'General', // [S7 Challenge 2] feeds the filter UI
      author: req.user._id
    });
    const populated = await newArticle.populate('author', 'name email role');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// [S4] PUT /api/articles/:id - protected update (author or admin only)
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article non trouve' });
    }
    // Ownership check: only the author or an admin may edit
    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: "Action interdite : vous n'etes pas l'auteur de cet article"
      });
    }
    article.title = req.body.title || article.title;
    article.content = req.body.content || article.content;
    if (req.body.category) article.category = req.body.category;
    const updated = await article.save();
    const populated = await updated.populate('author', 'name email role');
    res.status(200).json(populated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// [S4] DELETE /api/articles/:id - protected delete (author or admin only)
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article non trouve' });
    }
    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: "Action interdite : vous n'etes pas l'auteur de cet article"
      });
    }
    await Article.findByIdAndDelete(req.params.id);
    res
      .status(200)
      .json({ message: 'Article supprime avec succes', id: req.params.id });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllArticles,
  getMyArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};
