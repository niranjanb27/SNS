const User = require('../models/User');
const Post = require('../models/Post');
const Notification = require('../models/Notification');

exports.getUsers = async (req,res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

exports.deleteUser = async (req,res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: 'User deleted' });
};

exports.getPosts = async (req,res) => {
  const posts = await Post.find().populate('author','name avatar');
  res.json(posts);
};

exports.deletePost = async (req,res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Post deleted' });
};

exports.getNotifications = async (req,res) => {
  // admin view of all notifications
  const notes = await Notification.find().populate('user actor','name');
  res.json(notes);
};
