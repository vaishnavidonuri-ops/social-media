const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth.middleware');
const likeController = require('../controllers/like.controller');

router.post('/:postId', auth, likeController.likePost);
router.delete('/:postId', auth, likeController.unlikePost);
router.get('/:postId', auth, likeController.getPostLikes);

module.exports = router;

