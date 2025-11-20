import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { socket } from "../sockets/socket";

export default function Messages() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [currentUser] = useState(storedUser?.name || "Guest");
  const [friends, setFriends] = useState([]); // dynamically loaded
  const [activeFriend, setActiveFriend] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const scrollRef = useRef(null);

  // ✅ Register user and listen for messages
  useEffect(() => {
    socket.emit("registerUser", currentUser);

    socket.on("receiveMessage", (msg) => {
      if (
        (msg.sender === currentUser && msg.receiver === activeFriend?.name) ||
        (msg.sender === activeFriend?.name && msg.receiver === currentUser)
      ) {
        setMessages((prev) => [...prev, msg].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)));

      }
    });

    return () => socket.off("receiveMessage");
  }, [currentUser, activeFriend]);

  // ✅ Fetch users from MongoDB
  useEffect(() => {
    fetch("http://localhost:5000/api/auth/users")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((u) => u.name !== currentUser);
        setFriends(filtered);
        if (filtered.length > 0) setActiveFriend(filtered[0]);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, [currentUser]);

  // ✅ Fetch messages for selected chat (sorted oldest → newest)
useEffect(() => {
  if (!activeFriend) return;
  fetch(`http://localhost:5000/api/messages/${currentUser}/${activeFriend.name}`)
    .then((res) => res.json())
    .then((data) => {
      const sorted = data.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
      setMessages(sorted);
    })
    .catch((err) => console.error("Fetch messages error:", err));
}, [activeFriend]);


  // ✅ Send message
  const sendMessage = () => {
    if (!text.trim() || !activeFriend) return;
    const msgData = {
      sender: currentUser,
      receiver: activeFriend.name,
      message: text,
    };
    socket.emit("sendMessage", msgData);
    setText("");
  };

  // ✅ Auto-scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex h-[90vh] w-full max-w-7xl mx-auto bg-gray-100 rounded-2xl shadow-lg overflow-hidden mt-6">
      {/* LEFT SIDEBAR */}
      <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Chats</h2>
          <p className="text-sm opacity-90">{currentUser}</p>
        </div>

        {/* Friends List */}
        <div className="overflow-y-auto flex-1">
          {friends.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">
              No other users found.
            </p>
          ) : (
            friends.map((friend) => (
              <motion.div
                key={friend._id}
                onClick={() => setActiveFriend(friend)}
                whileHover={{ backgroundColor: "#f5f6f6" }}
                className={`flex items-center gap-3 p-3 cursor-pointer border-b border-gray-100 transition ${
                  activeFriend?.name === friend.name ? "bg-gray-200" : ""
                }`}
              >
                <div className="relative">
                  <img
                    src={`https://i.pravatar.cc/50?u=${friend.email}`}
                    alt={friend.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></span>
                </div>
                <div className="flex flex-col">
                  <p className="font-semibold text-gray-800">{friend.name}</p>
                  <p className="text-xs text-gray-500">{friend.email}</p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT CHAT WINDOW */}
      <div className="flex-1 flex flex-col bg-[#ece5dd] relative">
        {activeFriend ? (
          <>
            {/* Chat Header */}
            <div className="bg-[#075E54] text-white p-4 flex items-center gap-3">
              <img
                src={`https://i.pravatar.cc/50?u=${activeFriend.email}`}
                alt={activeFriend.name}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <div>
                <h3 className="font-semibold text-lg">{activeFriend.name}</h3>
                {/* <p className="text-sm opacity-80">Online</p> */}
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-chat-pattern">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    m.sender === currentUser ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm relative shadow ${
                      m.sender === currentUser
                        ? "bg-[#DCF8C6] text-gray-900 rounded-br-none"
                        : "bg-white text-gray-900 rounded-bl-none"
                    }`}
                  >
                    {m.message}
                    {/* <span className="text-[10px] text-gray-500 absolute bottom-1 right-2">
                      {new Date(m.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span> */}
                  </div>
                </motion.div>
              ))}
              <div ref={scrollRef}></div>
            </div>

            {/* Input Field */}
            <div className="p-3 bg-white border-t border-gray-300 flex items-center gap-3">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-gray-100 border border-gray-300 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
              />
              <motion.button
                onClick={sendMessage}
                whileTap={{ scale: 0.9 }}
                className="bg-[#25D366] text-white px-5 py-2 rounded-full font-semibold hover:bg-green-500 transition"
              >
                Send
              </motion.button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex justify-center items-center text-gray-500">
            Select a user to start chatting 💬
          </div>
        )}
      </div>
    </div>
  );
}
