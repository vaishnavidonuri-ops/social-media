const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Follower = sequelize.define('Follower', {
  followerId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  followingId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = Follower;
