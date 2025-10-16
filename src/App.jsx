import { useEffect, useState } from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://randomuser.me/api/");
      const data = await res.json();
      setUser(data.results[0]);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="w-full max-w-md">
        {loading ? (
          <div className="flex flex-col items-center text-white">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-xl animate-pulse">Loading profile...</p>
          </div>
        ) : (
          <>
            <ProfileCard user={user} />
            <div className="mt-6 flex justify-center">
              <button
                onClick={fetchUser}
                className="px-5 py-2 bg-white text-indigo-600 font-semibold rounded-lg shadow-md hover:bg-indigo-100 hover:shadow-lg transition duration-300"
              >
                🔄 Refresh Profile
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
