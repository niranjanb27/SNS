import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // ✅ Load user info from localStorage (after login)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <motion.div
      className="max-w-3xl mx-auto mt-10 bg-white shadow-xl rounded-2xl p-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col items-center">
        <img
          src={`https://api.dicebear.com/8.x/adventurer/svg?seed=${user.name}`}
          alt={user.name}
          className="w-24 h-24 rounded-full shadow-md mb-4"
        />
        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-gray-500">{user.email}</p>
      </div>

      <div className="mt-6 border-t pt-4">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">Account Info</h3>
        <p>
          <strong>User ID:</strong> {user._id}
        </p>
        <p>
          <strong>Joined:</strong>{" "}
          {new Date(user.createdAt || Date.now()).toLocaleDateString()}
        </p>
      </div>

      <motion.button
        onClick={handleLogout}
        whileTap={{ scale: 0.95 }}
        className="mt-6 bg-red-500 text-white px-6 py-2 rounded-lg shadow hover:bg-red-600 transition"
      >
        Logout
      </motion.button>
    </motion.div>
  );
}
