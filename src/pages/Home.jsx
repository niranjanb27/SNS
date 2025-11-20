import { useState } from "react";
import { motion } from "framer-motion";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      author: {
        name: "Anuj Dhamne",
        avatar:
          "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop",
      },
      text: "Just completed my React project! 🚀 Super happy with the results!",
      image:
        "https://images.unsplash.com/photo-1506765515384-028b60a970df?w=800&h=400&fit=crop",
      likes: 3,
      comments: [],
    },
    {
      _id: "2",
      author: {
        name: "Preet Dungarwal",
        avatar:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop",
      },
      text: "What’s everyone working on today? 🌱",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
      likes: 1,
      comments: [],
    },
    {
      _id: "3",
      author: {
        name: "Sara Mehta",
        avatar:
          "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop",
      },
      text: "Started learning MERN stack today 💻🔥",
      image:
        "https://images.unsplash.com/photo-1503264116251-35a269479413?w=800&h=400&fit=crop",
      likes: 2,
      comments: [],
    },
  ]);

  // ✅ Handle comment addition
  const addComment = (postId, commentText) => {
    if (!commentText.trim()) return;
    setPosts((prevPosts) =>
      prevPosts.map((p) =>
        p._id === postId
          ? { ...p, comments: [...p.comments, { text: commentText, author: "You" }] }
          : p
      )
    );
  };

  return (
    <motion.div
      className="max-w-7xl mx-auto mt-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Header Banner */}
      <motion.div
        className="relative overflow-hidden rounded-2xl mb-8 shadow-md"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop"
          alt="Dashboard Banner"
          className="w-full h-150 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent flex flex-col justify-end px-6 py-4">
          <motion.h1
            className="text-3xl text-white font-bold"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Welcome Back 
          </motion.h1>
          <motion.p
            className="text-gray-200 text-sm"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Explore what your friends are sharing today.
          </motion.p>
        </div>
      </motion.div>

      {/* Feed Section */}
      <motion.h2
        className="text-2xl font-bold mb-4 text-gray-800 bg-red-200 text-center rounded-2xl py-2"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Latest Posts
      </motion.h2>

      <div className="space-y-6">
        {posts.map((post, i) => (
          <motion.div
            key={post._id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <PostCard post={post} onAddComment={addComment} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
