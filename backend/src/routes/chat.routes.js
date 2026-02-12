const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const chatController = require('../controllers/chat.controller');

router.post('/send', auth, chatController.sendMessage);
router.get('/:otherUserId', auth, chatController.getMessagesWithUser);
router.put('/:messageId', auth, chatController.updateMessage);
router.delete('/:messageId', auth, chatController.deleteMessage);

module.exports = router;
