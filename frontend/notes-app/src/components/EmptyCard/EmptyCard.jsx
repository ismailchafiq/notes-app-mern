import { MdNoteAdd } from "react-icons/md";

const EmptyCard = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center h-96 text-center">
      <MdNoteAdd className="text-indigo-500 text-9xl mb-4 opacity-50" />
      <p className="text-2xl font-semibold text-gray-600 mb-2">
        {message || "No notes yet"}
      </p>
      <p className="text-gray-400">
        Create your first note by clicking the + button below
      </p>
    </div>
  );
};

export default EmptyCard;
