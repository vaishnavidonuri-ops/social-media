const express = require('express');
const router = express.Router();

const controller = require('../controllers/user.controller');
const auth = require('../middleware/auth.middleware');
const { registerValidation } = require('../validations/user.validation');

router.post('/register', registerValidation, controller.register);
router.post('/login', controller.login);
router.get('/me', auth, controller.getMe);
router.put('/me', auth, controller.updateMe);
router.delete('/me', auth, controller.deleteMe);
router.get('/', auth, controller.getAllUsers);

module.exports = router;
