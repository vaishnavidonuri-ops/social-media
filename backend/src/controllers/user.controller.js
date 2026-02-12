const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const APIResponse = require('../utils/APIResponse');
const apiResponse = new APIResponse();

exports.register = async (req, res) => {
  try {
    const { username, email, password, mobile_number, profile_picture, bio, is_private, dob } = req.body;

    const exists = await User.findOne({ where: { email } });
    if (exists) return apiResponse.validationErrorResponse(res, 'User already exists');

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      mobile_number,
      profile_picture,
      bio,
      is_private,
      dob
    });

    return apiResponse.createdResponse(res, user, 'User registered successfully');
  } catch (err) {
    return apiResponse.errorResponse(res, 'Registration failed', err.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return apiResponse.validationErrorResponse(res, 'Invalid credentials');

    const match = await bcrypt.compare(password, user.password);
    if (!match) return apiResponse.validationErrorResponse(res, 'Invalid credentials');

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    return apiResponse.successResponse(res, { token }, 'Login successful');
  } catch (err) {
    return apiResponse.errorResponse(res, 'Login failed', err.message);
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
    if (!user) return apiResponse.notFoundResponse(res, 'User not found');

    return apiResponse.successResponse(res, user, 'Profile fetched successfully');
  } catch (err) {
    return apiResponse.errorResponse(res, 'Failed to fetch profile', err.message);
  }
};

exports.updateMe = async (req, res) => {
  try {
    await User.update(req.body, { where: { id: req.user.id } });
    return apiResponse.successResponse(res, null, 'Profile updated successfully');
  } catch (err) {
    return apiResponse.errorResponse(res, 'Profile update failed', err.message);
  }
};

exports.deleteMe = async (req, res) => {
  try {
    await User.destroy({ where: { id: req.user.id } });
    return apiResponse.noContentResponse(res);
  } catch (err) {
    return apiResponse.errorResponse(res, 'Account deletion failed', err.message);
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    return apiResponse.successResponse(res, users, 'Users fetched successfully');
  } catch (err) {
    return apiResponse.errorResponse(res, 'Failed to fetch users', err.message);
  }
};
