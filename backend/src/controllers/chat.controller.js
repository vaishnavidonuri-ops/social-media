const { Chat, User } = require('../models');
const { Op } = require('sequelize');
const APIResponse = require('../utils/APIResponse');
const apiResponse = new APIResponse();

exports.sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { receiverId, message } = req.body;
    console.log("receiverId value:", receiverId);
    console.log("receiverId type:", typeof receiverId);
    if (!receiverId || typeof receiverId !== 'number') {
      return apiResponse.validationErrorResponse(
        res,
        'receiverId is required and must be a number'
      );
    }

    if (!message || typeof message !== 'string') {
      return apiResponse.validationErrorResponse(
        res,
        'message is required and must be a string'
      );
    }

    if (senderId === receiverId) {
      return apiResponse.validationErrorResponse(
        res,
        'You cannot send a message to yourself'
      );
    }

    const receiver = await User.findByPk(receiverId);
    if (!receiver) {
      return apiResponse.notFoundResponse(res, 'Receiver not found');
    }

    const chat = await Chat.create({ senderId, receiverId, message });

    return apiResponse.createdResponse(
      res,
      chat,
      'Message sent successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to send message',
      err.message
    );
  }
};

exports.getMessagesWithUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const otherUserId = parseInt(req.params.otherUserId, 10);

    if (!otherUserId || isNaN(otherUserId)) {
      return apiResponse.validationErrorResponse(
        res,
        'otherUserId must be a valid number'
      );
    }

    const messages = await Chat.findAll({
      where: {
        [Op.or]: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId }
        ]
      },
      include: [
        { model: User, as: 'Sender', attributes: ['id', 'username', 'email'] },
        { model: User, as: 'Receiver', attributes: ['id', 'username', 'email'] }
      ],
      order: [['createdAt', 'ASC']]
    });

    return apiResponse.successResponse(
      res,
      messages,
      'Messages fetched successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to fetch messages',
      err.message
    );
  }
};

exports.updateMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user.id;
    const { message } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return apiResponse.validationErrorResponse(
        res,
        'Message is required and must be a string'
      );
    }

    const chat = await Chat.findOne({
      where: {
        id: messageId,
        senderId: userId
      }
    });

    if (!chat) {
      return apiResponse.notFoundResponse(
        res,
        'Message not found or unauthorized'
      );
    }

    chat.message = message;
    await chat.save();

    return apiResponse.successResponse(
      res,
      chat,
      'Message updated successfully'
    );
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to update message',
      err.message
    );
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user.id;

    const chat = await Chat.findOne({
      where: {
        id: messageId,
        senderId: userId
      }
    });

    if (!chat) {
      return apiResponse.notFoundResponse(
        res,
        'Message not found or unauthorized'
      );
    }

    await chat.destroy();

    return apiResponse.noContentResponse(res);
  } catch (err) {
    return apiResponse.errorResponse(
      res,
      'Failed to delete message',
      err.message
    );
  }
};
