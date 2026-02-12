const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const controller = require('../controllers/post.controller');
const { createPostValidation } = require('../validations/post.validation');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ✅ Ensure uploads directory exists
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname); // e.g., 1678234523.jpg
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Routes
router.post(
  '/',
  auth,
  upload.single('image'),         // field name must match frontend FormData key
  createPostValidation,
  controller.createPost);

router.get('/me', auth, controller.getMyPosts);
router.get('/', auth, controller.getAllPosts);
router.delete('/:id', auth, controller.deletePost);

module.exports = router;
