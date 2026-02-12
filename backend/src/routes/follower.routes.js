const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const followerController = require('../controllers/follower.controller');

router.post('/follow', auth, followerController.followUser);
router.delete('/unfollow', auth, followerController.unfollowUser);
router.get('/followers/:userId', auth, followerController.getFollowers);
router.get('/following/:userId', auth, followerController.getFollowing);
router.delete('/remove', auth, followerController.removeFollower);

module.exports = router;
