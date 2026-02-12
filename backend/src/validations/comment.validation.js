const { Comment, Post } = require('../models');

exports.validateCommentText = (text) => {
  if (!text || text.trim() === '') {
    throw { status: 400, message: 'Comment text is required' };
  }
};

exports.validatePostExists = async (postId) => {
  const post = await Post.findByPk(postId);
  if (!post) {
    throw { status: 404, message: 'Post not found' };
  }
};

exports.validateCommentExists = async (commentId, userId) => {
  const comment = await Comment.findOne({
    where: { id: commentId, userId }
  });
  if (!comment) {
    throw { status: 404, message: 'Comment not found or unauthorized' };
  }
  return comment;
};
