const sequelize = require('../db');

const User = require('./user.model');
const Post = require('./post.model');
const Comment = require('./comment.model');
const Like = require('./like.model');
const Follower = require('./follower.model');
const Chat = require('./chat.model');

User.hasMany(Post, { foreignKey: 'userId', onDelete: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'userId' });

User.belongsToMany(Post, { through: Like, as: 'LikedPosts', foreignKey: 'userId' });
Post.belongsToMany(User, { through: Like, as: 'Likes', foreignKey: 'postId' });

User.hasMany(Comment, { foreignKey: 'userId', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'userId' });
Post.hasMany(Comment, { foreignKey: 'postId', onDelete: 'CASCADE' });
Comment.belongsTo(Post, { foreignKey: 'postId' });


User.belongsToMany(User, {
  through: Follower,
  as: 'Followers',
  foreignKey: 'followingId',
  otherKey: 'followerId'
});

User.belongsToMany(User, {
  through: Follower,
  as: 'Following',
  foreignKey: 'followerId',
  otherKey: 'followingId'
});

User.hasMany(Chat, { foreignKey: 'senderId', as: 'SentMessages' });
User.hasMany(Chat, { foreignKey: 'receiverId', as: 'ReceivedMessages' });
Chat.belongsTo(User, { foreignKey: 'senderId', as: 'Sender' });
Chat.belongsTo(User, { foreignKey: 'receiverId', as: 'Receiver' });


module.exports = {
  sequelize,
  User,
  Post,
  Comment,
  Like,
  Follower,
  Chat
};
