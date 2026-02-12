const { checkPostExists, checkAlreadyLiked, checkLikeExists } = require('../validations/like.validation');
const { Like, Post, User } = require('../models');
const APIResponse = require('../utils/APIResponse');

const apiResponse = new APIResponse();

exports.likePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user.id;

    await checkPostExists(postId);
    await checkAlreadyLiked(postId, userId);

    const like = await Like.create({ postId, userId });

    return apiResponse.createdResponse(
      res,
      like,
      'Post liked successfully'
    );
  } catch (err) {

    if (err.status) {
      if (err.status === 404) {
        return apiResponse.notFoundResponse(res, err.message);
      }
      if (err.status === 400) {
        return apiResponse.validationErrorResponse(res, err.message);
      }
    }

    return apiResponse.errorResponse(res, 'Failed to like post', err.message);
  }
};

exports.unlikePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user.id;

    const like = await checkLikeExists(postId, userId);
    await like.destroy();

    return apiResponse.noContentResponse(res);
  } catch (err) {
    if (err.status === 404) {
      return apiResponse.notFoundResponse(res, err.message);
    }

    return apiResponse.errorResponse(res, 'Failed to unlike post', err.message);
  }
};

exports.getPostLikes = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.postId, {
      include: [
        {
          model: User,
          as: 'Likes',
          attributes: ['id', 'username', 'email'],
          through: { attributes: [] }
        }
      ]
    });

    if (!post) {
      return apiResponse.notFoundResponse(res, 'Post not found');
    }

    return apiResponse.successResponse(
      res,
      post.Likes,
      'Post likes fetched successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(res, 'Failed to fetch likes', err.message);
  }
};
