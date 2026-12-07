const express = require('express');
const router = express.Router();
const {
  getAllArticles,
  getMyArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
} = require('../controllers/articleController');
const { protect } = require('../middlewares/authMiddleware');

// ----- Public reads -----
router.get('/', getAllArticles);
// [S4 Exercise 2 - point 1] MUST be declared BEFORE '/:id'
// (otherwise Express would treat "my-articles" as an :id parameter)
router.get('/my-articles', protect, getMyArticles);
router.get('/:id', getArticleById);

// ----- Protected writes (JWT required) -----
router.post('/', protect, createArticle);
router.put('/:id', protect, updateArticle);
router.delete('/:id', protect, deleteArticle);

module.exports = router;
