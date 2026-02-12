class APIResponse {
  successResponse(res, data = null, msg = 'Success') {
    return res.status(200).json({
      success: true,
      message: msg,
      data
    });
  }

  createdResponse(res, data = null, msg = 'Resource created successfully') {
    return res.status(201).json({
      success: true,
      message: msg,
      data
    });
  }

  noContentResponse(res) {
    return res.status(204).send();
  }

  validationErrorResponse(res, msg = 'Validation error', errors = null) {
    return res.status(400).json({
      success: false,
      message: msg,
      errors
    });
  }

  unauthorizedResponse(res, msg = 'Unauthorized access') {
    return res.status(401).json({
      success: false,
      message: msg
    });
  }

  forbiddenResponse(res, msg = 'Forbidden access') {
    return res.status(403).json({
      success: false,
      message: msg
    });
  }

  notFoundResponse(res, msg = 'Resource not found') {
    return res.status(404).json({
      success: false,
      message: msg
    });
  }

  rateLimitResponse(res, msg = 'Too many requests, please try again later') {
    return res.status(429).json({
      success: false,
      message: msg
    });
  }

  errorResponse(res, msg = 'Something went wrong', error = null) {
    return res.status(500).json({
      success: false,
      message: msg,
      error
    });
  }
}

module.exports = APIResponse;
