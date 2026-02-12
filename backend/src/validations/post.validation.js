const APIResponse = require('../utils/APIResponse');
const apiResponse = new APIResponse();

module.exports.createPostValidation = (req, res, next) => {
  const { caption } = req.body;

  // Check if file is uploaded
  if (!req.file) {
    return apiResponse.validationErrorResponse(res, 'Image file is required');
  }

  // Optional: check that caption is a string
  if (caption && typeof caption !== 'string') {
    return apiResponse.validationErrorResponse(res, 'Caption must be a string');
  }

  next();
};
