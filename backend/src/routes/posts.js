const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { createPost, getFeed, getPost, likePost } = require('../controllers/postController');

router.post('/', auth, createPost);
router.get('/feed', auth, getFeed);
router.get('/:id', auth, getPost);
router.post('/:id/like', auth, likePost);

module.exports = router;
