const { User, Follower } = require('../models');
const APIResponse = require('../utils/APIResponse');

const apiResponse = new APIResponse();

exports.followUser = async (req, res) => {
  try {
    const followerId = req.user.id;
    const { followingId } = req.body;

    if (!followingId || typeof followingId !== 'number') {
      return apiResponse.validationErrorResponse(
        res,
        'followingId is required and must be a number'
      );
    }

    if (followerId === followingId) {
      return apiResponse.validationErrorResponse(
        res,
        'You cannot follow yourself'
      );
    }

    const userToFollow = await User.findByPk(followingId);
    if (!userToFollow) {
      return apiResponse.notFoundResponse(res, 'User not found');
    }

    const existing = await Follower.findOne({
      where: { followerId, followingId }
    });

    if (existing) {
      return apiResponse.validationErrorResponse(
        res,
        'Already following this user'
      );
    }

    await Follower.create({ followerId, followingId });

    return apiResponse.createdResponse(
      res,
      null,
      `You are now following ${userToFollow.username}`
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to follow user',
      err.message
    );
  }
};

exports.unfollowUser = async (req, res) => {
  try {
    const followerId = req.user.id;
    const { followingId } = req.body;

    if (!followingId || typeof followingId !== 'number') {
      return apiResponse.validationErrorResponse(
        res,
        'followingId is required and must be a number'
      );
    }

    const follow = await Follower.findOne({
      where: { followerId, followingId }
    });

    if (!follow) {
      return apiResponse.notFoundResponse(
        res,
        'You are not following this user'
      );
    }

    await follow.destroy();

    return apiResponse.noContentResponse(res);
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to unfollow user',
      err.message
    );
  }
};

exports.getFollowers = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByPk(userId, {
      include: [
        {
          model: User,
          as: 'Followers',
          attributes: ['id', 'username', 'email']
        }
      ]
    });

    if (!user) {
      return apiResponse.notFoundResponse(res, 'User not found');
    }

    return apiResponse.successResponse(
      res,
      user.Followers,
      'Followers fetched successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to fetch followers',
      err.message
    );
  }
};

exports.getFollowing = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByPk(userId, {
      include: [
        {
          model: User,
          as: 'Following',
          attributes: ['id', 'username', 'email']
        }
      ]
    });

    if (!user) {
      return apiResponse.notFoundResponse(res, 'User not found');
    }

    return apiResponse.successResponse(
      res,
      user.Following,
      'Following list fetched successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to fetch following list',
      err.message
    );
  }
};

exports.removeFollower = async (req, res) => {
  const userId = req.user.id;
  const { followerId } = req.body;

  await Follower.destroy({
    where: {
      followerId,
      followingId: userId
    }
  });

  return apiResponse.noContentResponse(res);
};
