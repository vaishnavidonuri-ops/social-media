const { Comment, User } = require('../models');
const APIResponse = require('../utils/APIResponse');
const {
  validateCommentText,
  validatePostExists,
  validateCommentExists
} = require('../validations/comment.validation');

const apiResponse = new APIResponse();

exports.createComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;
    const { comment } = req.body;

    validateCommentText(comment);
    await validatePostExists(postId);

    const newComment = await Comment.create({
      comment,
      postId,
      userId
    });

    return apiResponse.createdResponse(
      res,
      newComment,
      'Comment created successfully'
    );
  } catch (err) {
    if (err.status === 400) {
      return apiResponse.validationErrorResponse(res, err.message);
    }
    if (err.status === 404) {
      return apiResponse.notFoundResponse(res, err.message);
    }

    return apiResponse.errorResponse(
      res,
      'Failed to create comment',
      err.message
    );
  }
};

exports.getCommentsByPost = async (req, res) => {
  try {
    const postId = parseInt(req.params.postId, 10);

    await validatePostExists(postId);

    const comments = await Comment.findAll({
      where: { postId },
      order: [['createdAt', 'DESC']],
      include: [
        { model: User, attributes: ['id', 'username', 'email'] }
      ]
    });

    return apiResponse.successResponse(
      res,
      comments,
      'Comments fetched successfully'
    );
  } catch (err) {
    if (err.status === 404) {
      return apiResponse.notFoundResponse(res, err.message);
    }

    return apiResponse.errorResponse(
      res,
      'Failed to fetch comments',
      err.message
    );
  }
};

exports.updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;
    const { comment } = req.body;

    validateCommentText(comment);

    const existingComment = await validateCommentExists(commentId, userId);

    existingComment.comment = comment;
    await existingComment.save();

    return apiResponse.successResponse(
      res,
      existingComment,
      'Comment updated successfully'
    );
  } catch (err) {
    if (err.status === 400) {
      return apiResponse.validationErrorResponse(res, err.message);
    }
    if (err.status === 404) {
      return apiResponse.notFoundResponse(res, err.message);
    }

    return apiResponse.errorResponse(
      res,
      'Failed to update comment',
      err.message
    );
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;

    const comment = await validateCommentExists(commentId, userId);
    await comment.destroy();

    return apiResponse.noContentResponse(res);
  } catch (err) {
    if (err.status === 404) {
      return apiResponse.notFoundResponse(res, err.message);
    }

    return apiResponse.errorResponse(
      res,
      'Failed to delete comment',
      err.message
    );
  }
};
