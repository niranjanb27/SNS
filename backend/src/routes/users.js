const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { getMyProfile, updateMyProfile, getUserById, addFriend, getFriends } = require('../controllers/userController');

router.get('/me', auth, getMyProfile);
router.put('/me', auth, updateMyProfile);
router.get('/friends', auth, getFriends);
router.post('/friend/:id', auth, addFriend);
router.get('/:id', auth, getUserById);

module.exports = router;
