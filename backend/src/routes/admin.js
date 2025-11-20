const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');
const { getUsers, deleteUser, getPosts, deletePost, getNotifications } = require('../controllers/adminController');

router.get('/users', auth, admin, getUsers);
router.delete('/user/:id', auth, admin, deleteUser);
router.get('/posts', auth, admin, getPosts);
router.delete('/post/:id', auth, admin, deletePost);
router.get('/notifications', auth, admin, getNotifications);

module.exports = router;
