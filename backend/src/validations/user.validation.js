const APIResponse = require('../utils/APIResponse');
const apiResponse = new APIResponse();

exports.registerValidation = (req, res, next) => {
  const { username, email, password, mobile_number } = req.body;

  if (!username || !email || !password) {
    return apiResponse.validationErrorResponse(res, "Username, email, and password are required");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return apiResponse.validationErrorResponse(res, "Invalid email format");
  }

  const passwordRegex = /^(?=.*[@$!%*?#&]).{6,}$/;
  if (!passwordRegex.test(password)) {
    return apiResponse.validationErrorResponse(res, 
      "Password must be at least 6 characters and include at least one special character (@$!%*?#&)"
    );
  }

  if (mobile_number) {
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile_number)) {
      return apiResponse.validationErrorResponse(res, "Mobile number must be exactly 10 digits");
    }
  }

  next();
};
