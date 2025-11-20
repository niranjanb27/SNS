const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  author: { type: String, required: true },
  text: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

const postSchema = new mongoose.Schema({
  author: {
    name: String,
    avatar: String,
  },
  text: String,
  image: String,
  likes: { type: Number, default: 0 },
  comments: [commentSchema],
});

module.exports = mongoose.model("Post", postSchema);
