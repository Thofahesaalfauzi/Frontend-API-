function ProfileCard({ user }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300">
      {/* Header Gradient */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-28"></div>

      {/* Profile Image */}
      <div className="flex flex-col items-center -mt-16 px-6 pb-6">
        <img
          src={user.picture.large}
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-white shadow-md"
        />

        {/* Nama */}
        <h2 className="mt-4 text-2xl font-bold text-gray-800">
          {user.name.first} {user.name.last}
        </h2>

        {/* Email */}
        <p className="text-gray-600 text-sm mt-1">{user.email}</p>

        {/* Lokasi */}
        <p className="text-gray-500 text-sm">
          📍 {user.location.city}, {user.location.country}
        </p>

        {/* Gender Badge */}
        <span
          className={`mt-2 px-3 py-1 text-xs font-semibold rounded-full ${
            user.gender === "male"
              ? "bg-blue-100 text-blue-600"
              : "bg-pink-100 text-pink-600"
          }`}
        >
          {user.gender.toUpperCase()}
        </span>

        {/* Info Tambahan */}
        <div className="mt-4 bg-gray-50 w-full rounded-lg p-3 text-sm text-gray-700 flex justify-between items-center">
          <span>📞 {user.phone}</span>
          <span className="text-indigo-600 font-semibold">@{user.login.username}</span>
        </div>

      </div>
    </div>
  );
}

export default ProfileCard;
