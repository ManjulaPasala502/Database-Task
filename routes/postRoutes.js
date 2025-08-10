const express = require('express');
const router = express.Router();
const postController = require('../controller/postController');

const{getPosts,addPost,deletePost,updatePost}=require('../controller/postController')

// Routes
router.get('/getPosts', postController.getPosts);
router.post('/addPosts', postController.addPost);
router.delete('/delPosts/:id', postController.deletePost);
router.patch('/updatePosts/:id', postController.updatePost);

module.exports = router;
