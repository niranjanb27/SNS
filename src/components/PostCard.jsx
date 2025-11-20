import { motion } from "framer-motion";
import { useState } from "react";

export default function PostCard({ post, onAddComment }) {
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");

  // ❤️ Like Handler
  const handleLike = () => {
    if (liked) setLikes(likes - 1);
    else setLikes(likes + 1);
    setLiked(!liked);
  };

  // 💬 Comment Handler
  const handleAddComment = () => {
    if (!comment.trim()) return;
    onAddComment(post._id, comment);
    setComment("");
  };

  return (
    <motion.div
      className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      {/* 👤 Author Info */}
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={post.author?.avatar}
          alt={post.author?.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold text-gray-800">{post.author?.name}</h3>
          <p className="text-gray-500 text-sm">Posted 2h ago</p>
        </div>
      </div>

      {/* 🖼️ Post Image */}
      {post.image && (
        <motion.img
          src={post.image}
          alt="Post"
          className="w-full max-h-96 object-cover"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.4 }}
        />
      )}

      {/* 📝 Post Text */}
      <div className="px-4 py-3">
        <p className="text-gray-700 mb-3">{post.text}</p>

        {/* ❤️ 💬 🔁 Actions */}
        <div className="flex justify-around text-gray-600 text-sm font-medium border-t pt-3 pb-2">
          {/* ❤️ Like */}
          <motion.button
            onClick={handleLike}
            className={`flex items-center gap-1 ${
              liked ? "text-red-500" : "text-gray-600 hover:text-red-500"
            }`}
            whileTap={{ scale: 1.3 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {liked ? "❤️" : "🤍"} {likes}
          </motion.button>

          {/* 💬 Comment */}
          <motion.button
            whileTap={{ scale: 1.2 }}
            className="hover:text-blue-500"
          >
            💬 Comment
          </motion.button>

          {/* 🔁 Share */}
          {/* <motion.button
            whileTap={{ scale: 1.2 }}
            className="hover:text-green-500"
          >
            🔁 Share
          </motion.button> */}
        </div>
      </div>

      {/* 💬 Comments Section */}
      <div className="px-4 py-3 border-t bg-gray-50">
        <h4 className="font-semibold text-gray-700 mb-2">Comments</h4>

        {post.comments?.length > 0 ? (
          post.comments.map((c, i) => (
            <div key={i} className="bg-white shadow-sm p-2 rounded mb-2">
              <p className="text-sm">
                <span className="font-semibold">{c.author}:</span> {c.text}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500 mb-2">No comments yet.</p>
        )}

        {/* Add Comment Input */}
        <div className="flex gap-2 mt-2">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 border rounded-full px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <motion.button
            onClick={handleAddComment}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition"
          >
            Post
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
