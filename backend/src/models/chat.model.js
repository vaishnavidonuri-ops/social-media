const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Chat = sequelize.define('Chat', {
  senderId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  receiverId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  }
});

module.exports = Chat;
