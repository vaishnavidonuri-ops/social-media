const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Post = sequelize.define('Post', {
  caption: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  media_url: {
    type: DataTypes.STRING,
    allowNull: false
  },
  media_type: {
    type: DataTypes.ENUM('image', 'video'),
    allowNull: false
  }
});

module.exports = Post;
