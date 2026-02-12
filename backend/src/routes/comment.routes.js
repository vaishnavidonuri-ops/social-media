const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const commentController = require('../controllers/comment.controller');

router.post('/:postId', auth, commentController.createComment);
router.get('/:postId', auth, commentController.getCommentsByPost);
router.put('/:commentId', auth, commentController.updateComment);
router.delete('/:commentId', auth, commentController.deleteComment);

module.exports = router;
