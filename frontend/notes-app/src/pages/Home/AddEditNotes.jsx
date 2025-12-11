import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";

const AddEditNotes = ({ type, noteData, onClose, refreshNotes }) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState(noteData?.title || "");
  const [content, setContent] = useState(noteData?.content || "");
  const [tags, setTags] = useState(noteData?.tags || "");

  const addNewNote = async () => {
    try {
      const response = await axiosInstance.post("/add-note", {
        title,
        content,
        tags,
      });

      if (response.data && response.data.note) {
        refreshNotes();   // 👈 رجّع النوتس
        onClose();        // 👈 سدّ المودال
        navigate("/dashboard");
      }
    } catch (error) {
      console.log("Error adding note:", error);
    }
  };

  const editExistingNote = async () => {
    try {
      const response = await axiosInstance.put(`/edit-note/${noteData._id}`, {
        title,
        content,
        tags,
      });

      if (response.data && response.data.note) {
        refreshNotes();   // 👈 رجّع النوتس
        onClose();        // 👈 سدّ المودال
        navigate("/dashboard");
      }
    } catch (error) {
      console.log("Error editing note:", error);
    }
  };

  const handleSave = () => {
    if (type === "add") addNewNote();
    else editExistingNote();
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 mt-10">

      <h2 className="text-xl font-bold mb-4">
        {type === "add" ? "Add Note" : "Edit Note"}
      </h2>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-1">TITLE</label>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-1">CONTENT</label>
        <textarea
          placeholder="Content"
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 resize-none"
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-1">TAGS</label>
        <input
          type="text"
          placeholder="Tags (ex: work, personal)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
      </div>

      <button
        onClick={handleSave}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold"
      >
        {type === "add" ? "ADD" : "UPDATE"}
      </button>

    </div>
  );
};

export default AddEditNotes;
