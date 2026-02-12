const { Post, User } = require('../models');
const APIResponse = require('../utils/APIResponse');
const apiResponse = new APIResponse();
const path = require('path');

exports.createPost = async (req, res) => {
  try {
    const { caption } = req.body;

    if (!req.file) {
      return apiResponse.validationErrorResponse(res, 'Image file is required');
    }

    // Determine media_type from file extension
    const ext = path.extname(req.file.originalname).toLowerCase();
    const media_type = ['.jpg', '.jpeg', '.png', '.gif'].includes(ext) ? 'image' : 'video';

    const post = await Post.create({
      caption: caption || '',
      media_url: req.file.path.replace(/\\/g, "/"), // Windows fix for backslashes // save uploaded file path
      media_type,
      userId: req.user.id
    });

    return apiResponse.createdResponse(
      res,
      post,
      'Post created successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to create post',
      err.message
    );
  }
};

exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      where: { userId: req.user.id },
      include: {
        model: User,
        attributes: ['id', 'username', 'email']
      },
      order: [['createdAt', 'DESC']]
    });

    return apiResponse.successResponse(
      res,
      posts,
      'My posts fetched successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to fetch posts',
      err.message
    );
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: {
        model: User,
        attributes: ['id', 'username', 'email']
      },
      order: [['createdAt', 'DESC']]
    });

    return apiResponse.successResponse(
      res,
      posts,
      'All posts fetched successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to fetch posts',
      err.message
    );
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!post) {
      return apiResponse.notFoundResponse(res, 'Post not found');
    }

    await post.destroy();

    return apiResponse.noContentResponse(res);
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to delete post',
      err.message
    );
  }
};
