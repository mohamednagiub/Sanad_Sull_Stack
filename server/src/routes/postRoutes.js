const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { protect } = require('../middleware/auth');

router.get('/', protect, postController.getPosts);
router.post('/', protect, postController.createPost);
router.put('/:id/like', protect, postController.likePost);
router.post('/:id/comment', protect, postController.addComment);

module.exports = router;
