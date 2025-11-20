import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 flex justify-between items-center shadow">
      <Link to="/" className="text-2xl font-bold">SNS </Link>

      {token && (
        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/messages" className="hover:underline">Messages</Link>
          <Link to="/notifications" className="hover:underline">Notifications</Link>
          <Link to="/profile" className="hover:underline">Profile</Link>
          <button
            onClick={handleLogout}
            className=" px-4 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
