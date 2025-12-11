import React from "react";
import { FaSearch, FaTimes } from "react-icons/fa"; // أيقونات للبحث والحذف (اختياري)

const SearchBar = ({ value, onChange, handleSearch, onClearSearch }) => {
  return (
    <div className="flex items-center gap-2 w-full max-w-md mx-auto bg-white border border-gray-300 rounded-lg px-3 py-2 shadow-sm">
      {/* حقل الإدخال */}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search notes..."
        className="flex-1 px-2 py-1 focus:outline-none"
      />

      {/* زر البحث */}
      <button
        onClick={handleSearch}
        className="text-indigo-600 hover:text-indigo-800 transition"
      >
        <FaSearch size={18} />
      </button>

      {/* زر حذف البحث */}
      {value && (
        <button
          onClick={onClearSearch}
          className="text-gray-400 hover:text-red-500 transition"
        >
          <FaTimes size={18} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
