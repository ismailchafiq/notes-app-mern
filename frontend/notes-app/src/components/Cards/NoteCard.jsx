import moment from "moment";
import React from "react";
import { FaThumbtack, FaEdit, FaTrash } from "react-icons/fa";

const NoteCard = ({ title, date, content, tags, onPinNote, onEdit, onDelete }) => {
  return (
    <div className="flex justify-center">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h6 className="text-lg font-semibold text-gray-800">{title}</h6>
          <div className="flex items-center gap-2">
            <button 
              onClick={onPinNote} 
              className="text-yellow-500 hover:text-yellow-600 transition"
              aria-label="Pin note"
            >
              <FaThumbtack />
            </button>
            <span className="text-xs text-gray-400">{moment(date).format("DD MMM YYYY")}</span>
          </div>
        </div>

        {/* Content */}
        <p className="text-gray-700 text-sm mb-4 line-clamp-4">{content}</p>

        {/* Footer */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">{date}</span>
          {tags && (
            <span className="text-xs text-indigo-600 font-medium px-3 py-1 bg-indigo-100 rounded-full">
              {tags}
            </span>
          )}
          <div className="flex gap-3">
            <button onClick={onEdit} className="text-blue-500 hover:text-blue-600 transition">
              <FaEdit />
            </button>
            <button onClick={onDelete} className="text-red-500 hover:text-red-600 transition">
              <FaTrash />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NoteCard;
