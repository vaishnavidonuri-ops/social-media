const jwt = require('jsonwebtoken');
const { User } = require('../models');
const APIResponse = require('../utils/APIResponse');
const apiResponse = new APIResponse();

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return apiResponse.unauthorizedResponse(res, 'Token required');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findByPk(decoded.id);
    if (!user) return apiResponse.unauthorizedResponse(res, 'User does not exist');

    req.user = user;
    next();
  } catch (err) {
    return apiResponse.unauthorizedResponse(res, 'Invalid token');
  }
};
