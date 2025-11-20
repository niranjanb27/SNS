import { useEffect, useState } from "react";
import { socket } from "../sockets/socket";

export default function Notifications() {
  const currentUser = JSON.parse(localStorage.getItem("user"))?.name || "Guest";
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // ✅ Register user with socket (important for receiving personal notifications)
    socket.emit("registerUser", currentUser);

    // ✅ Fetch existing notifications from DB
    fetch(`http://localhost:5000/api/notifications/${currentUser}`)
      .then((res) => res.json())
      .then(setNotifications)
      .catch((err) => console.error("Error fetching notifications:", err));

    // ✅ Real-time notifications via Socket.io
    socket.on("receiveNotification", (notif) => {
      if (notif.user === currentUser) {
        setNotifications((prev) => [notif, ...prev]);
      }
    });

    return () => socket.off("receiveNotification");
  }, [currentUser]);

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white text-center py-4">
        <h2 className="text-xl font-semibold">🔔 Notifications</h2>
      </div>

      <div className="p-4 h-[70vh] overflow-y-auto bg-gray-50">
        {notifications.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">No notifications yet</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {notifications.map((n, i) => (
              <li
                key={i}
                className={`p-3 ${
                  n.read ? "bg-white" : "bg-blue-50"
                } hover:bg-blue-100 transition`}
              >
                <p className="text-gray-800 font-medium">{n.message}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(n.createdAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
