import React, { useCallback, useEffect } from "react";
import { MdAdd } from "react-icons/md";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";
import NoteCard from "../../components/Cards/NoteCard";
import EmptyCard from "../../components/EmptyCard/EmptyCard";
import Navbar from "../../components/Navbar/Navbar";
import Toast from "../../components/ToastMessage/toast";
import AddEditNotes from "../../pages/Home/AddEditNotes";
import axiosInstance from "../../utils/axiosInstance";

const Home = () => {
  const [isAddEditNoteOpen, setIsAddEditNoteOpen] = React.useState({
    isShow: false,
    type: "add",
    noteData: null,
  });

  const [showToastMsg, setShowToastMsg] = React.useState({
    isShow: false,
    message: "",
    type: "success",
  });

  const [allNotes, setAllNotes] = React.useState([]);
  const [userInfo, setUserInfo] = React.useState(null);
  const [isSearch, setIsSearch] = React.useState(false);
  const navigate = useNavigate();

  const handleCloseToast = () => {
    setShowToastMsg({ isShow: false, message: "", type: "success" });
  };

  // ---------------- GET USER INFO ----------------
  const getUserInfo = useCallback(async () => {
    try {
      const response = await axiosInstance.get("/user/info");
      setUserInfo(response.data);
    } catch {
      navigate("/login");
    }
  }, [navigate]);

  // ---------------- GET ALL NOTES ----------------
  const getAllNotes = async () => {
    try {
      const response = await axiosInstance.get("/get-all-notes");
      if (response.data && response.data.notes) {
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.log("Error fetching notes:", error);
    }
  };

  // ---------------- DELETE NOTE ----------------
  const deleteNote = async (noteId) => {
    try {
      const response = await axiosInstance.delete(`/delete-note/${noteId}`);
      if (response.data && !response.data.error) {
        setShowToastMsg({
          isShow: true,
          message: "Note deleted successfully",
          type: "success",
        });
        getAllNotes();
      }
    } catch (error) {
      setShowToastMsg({
        isShow: true,
        message: "Failed to delete note",
        type: "error",
      });
    }
  };

  // ------------ PIN NOTE ----------------
  const pinNote = async (noteId) => {
    try {
      const response = await axiosInstance.put(`/update-note-pinned/${noteId}`);
      if (response.data && !response.data.error) {
        getAllNotes();
      }
    } catch (error) {
      console.log("Error pinning note:", error);
    }
  };

  //search for a note
   const searchNote = async (query) => {
    try {
      const response = await axiosInstance.get(`/search-notes?query=${query}`);
      if (response.data && response.data.notes) {
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.log("Error searching notes:", error);
    }
  }
  // ------------ ON PAGE LOAD ----------------
  useEffect(() => {
    getUserInfo();
    getAllNotes();
  }, [getUserInfo]);

  // ---------------- HANDLE ADD/EDIT MODAL ----------------
  const openAddNoteModal = () =>
    setIsAddEditNoteOpen({ isShow: true, type: "add", noteData: null });

  const openEditNoteModal = (note) =>
    setIsAddEditNoteOpen({ isShow: true, type: "edit", noteData: note });

  const closeModal = () =>
    setIsAddEditNoteOpen({ isShow: false, type: "add", noteData: null });

  return (
    <>
      <Navbar userInfo={userInfo} searchNote={searchNote} />

      <div className="container mx-auto mt-8">
        {allNotes.length > 0 ? (
          <div className="grid grid-cols-3 gap-4">
            {allNotes.map((note) => (
              <NoteCard
                key={note._id}
                title={note.title}
                date={note.createdAt}
                content={note.content}
                tag={note.tags}
                onEdit={() => openEditNoteModal(note)}
                onDelete={() => deleteNote(note._id)}
                onPinNote={() => pinNote(note._id)}
              />
            ))}
          </div>
        ) : (
          <EmptyCard />
        )}
      </div>
      {/* ADD BUTTON */}
      <button
        onClick={openAddNoteModal}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 p-4 rounded-full shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-110"
      >
        <MdAdd className="text-white text-3xl" />
      </button>

      {/* MODAL */}
      <Modal
        isOpen={isAddEditNoteOpen.isShow}
        onRequestClose={closeModal}
        style={{ overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)" } }}
      >
        <AddEditNotes
          type={isAddEditNoteOpen.type}
          noteData={isAddEditNoteOpen.noteData}
          onClose={closeModal}
          refreshNotes={getAllNotes}
        />
      </Modal>

      {/* TOAST */}
      <Toast
        isShow={showToastMsg.isShow}
        message={showToastMsg.message}
        type={showToastMsg.type}
        onClose={handleCloseToast}
      />
    </>
  );
};

export default Home;
