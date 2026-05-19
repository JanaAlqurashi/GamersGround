import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FollowingPage() {
  const navigate = useNavigate();
const [users, setUsers] = useState([]);

useEffect(() => {
  const getFollowing = async () => {
    try {
      const res = await api.get("/api/following");

      setUsers(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  getFollowing();
}, []);

  const unfollowUser = async (id) => {
  try {
    await api.post(`/api/unfollow/${id}`);

    // نحذف الشخص من القائمة مباشرة
    setUsers((prev) => prev.filter((u) => u.id !== id));

  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="min-h-screen flex justify-center bg-black p-6">
      <div className="w-[375px] min-h-[812px] bg-[#EEF4FF] rounded-[10px] overflow-hidden shadow-2xl border border-gray-300">

        <div className="h-20 bg-[#08223E] text-white flex items-center justify-between px-5 rounded-b-3xl">
          <button onClick={() => navigate(-1)} className="text-4xl leading-none">
            ←
          </button>

          <h1 className="text-2xl font-semibold">Following</h1>

          <span className="text-4xl">⌕</span>
        </div>

        <div className="p-4 space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-gray-100 border overflow-hidden flex items-center justify-center text-2xl">
                👤
              </div>

              <div className="flex-1">
                <h2 className="font-bold text-lg text-black">{user.name}</h2>
                <p className="text-[#0B4F71] text-sm">{user.game}</p>
                <p className="text-sm text-gray-500">
                  🏆 {user.winRate} · {user.tournaments} Tournaments
                </p>
              </div>

              <button
  onClick={() => followUser(user.id)}
  className="bg-[#07879D] text-white px-4 py-2 rounded-xl shadow"
>
  Follow
</button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}