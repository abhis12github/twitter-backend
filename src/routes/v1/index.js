const express = require("express");
const tweetController = require("../../controllers/tweet-controller");
const userController = require("../../controllers/user-controller");
const authenticate = require("../../middlewares/authenticate");
const likeController = require("../../controllers/like-controller");
const commentController = require("../../controllers/comment-controller");
const Router = express.Router();

Router.post("/tweets", tweetController.createTweet);
Router.post('/signup', userController.signup);
Router.post('/login', userController.login);
Router.post('/likes/toggle', likeController.toogleLike);
Router.post('/comment', commentController.createComment);
Router.get('/tweets/:id', tweetController.getTweet);

module.exports = Router;  