import React from "react";

const ProfilInfo = ({fullName, onLogout }) => {
  return (
    <div className="flex items-center gap-3 bg-white shadow-md rounded-lg px-4 py-2">
      {/* Avatar Circle */}
      <div className="w-10 h-10 flex items-center justify-center bg-indigo-600 text-white font-bold rounded-full">
        {fullName?.slice(0, 2).toUpperCase()}
      </div>

      {/* User name & logout */}
      <div>
        <p className="text-gray-800 font-medium">{fullName}</p>
        <button
          onClick={onLogout}
          className="text-sm text-red-500 hover:underline"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilInfo;
