import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const openPosts = (userId) => {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setSelectedUser(userId);
      });
  };

  const closeModal = () => {
    setSelectedUser(null);
    setPosts([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-6 tracking-wide">User Dashboard</h1>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center bg-gray-800 rounded-full px-4 py-2 w-full max-w-md shadow-md">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search user..."
            className="bg-transparent outline-none px-3 w-full text-gray-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {users
          .filter((u) =>
            u.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((user) => (
            <div
              key={user.id}
              onClick={() => openPosts(user.id)}
              className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition transform duration-200 cursor-pointer"
            >
              <h2 className="text-xl font-semibold mb-2">{user.name}</h2>
              <p className="text-gray-400 text-sm">{user.email}</p>
              <p className="text-gray-500 text-sm mt-1">{user.company.name}</p>
            </div>
          ))}
      </div>

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 rounded-2xl p-6 max-w-2xl w-full relative shadow-2xl animate-fadeIn">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              ✖
            </button>
            <h3 className="text-2xl font-bold mb-4">User Posts</h3>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              {posts.map((post) => (
                <div key={post.id} className="bg-gray-800 p-4 rounded-xl shadow-md">
                  <h4 className="font-semibold text-lg">{post.title}</h4>
                  <p className="text-gray-400 text-sm mt-1">{post.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
