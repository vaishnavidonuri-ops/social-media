const { Like, Post } = require('../models');

exports.checkPostExists = async (postId) => {
  const post = await Post.findByPk(postId);
  if (!post) {
    throw { status: 404, message: 'Post not found' };
  }
};

exports.checkAlreadyLiked = async (postId, userId) => {
  const like = await Like.findOne({ where: { postId, userId } });
  if (like) {
    throw { status: 400, message: 'You already liked this post' };
  }
};

exports.checkLikeExists = async (postId, userId) => {
  const like = await Like.findOne({ where: { postId, userId } });
  if (!like) {
    throw { status: 404, message: 'Like not found' };
  }
  return like;
};
