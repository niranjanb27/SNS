const Post = require('../models/Post');

exports.createPost = async (req,res) => {
  const post = await Post.create({
    author: req.user.id,
    text: req.body.text,
    media: req.body.media || []
  });
  res.json(post);
};

exports.getFeed = async (req,res) => {
  // Basic feed: latest posts. Enhance with friend filtering later.
  const posts = await Post.find().populate('author','name avatar').sort({ createdAt: -1 });
  res.json(posts);
};

exports.getPost = async (req,res) => {
  const post = await Post.findById(req.params.id).populate('author','name avatar');
  if(!post) return res.status(404).json({ msg: 'Post not found' });
  res.json(post);
};

exports.likePost = async (req,res) => {
  const post = await Post.findById(req.params.id);
  if(!post) return res.status(404).json({ msg: 'Post not found' });
  const idx = post.likes.findIndex(id => id.toString() === req.user.id);
  if(idx === -1) {
    post.likes.push(req.user.id);
  } else {
    post.likes.splice(idx,1);
  }
  await post.save();
  res.json({ likes: post.likes.length, liked: idx === -1 });
};
