import React from "react";
import { LuCheck } from "react-icons/lu";
import { MdErrorOutline } from "react-icons/md";
const Toast = ({
  isShow = false,
  message = "",
  type = "success",
  onClose = () => {},
}) => {
  React.useEffect(() => {
    if (isShow) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isShow, onClose]);

  if (!isShow) return null;

  const bgColor = type === "error" ? "bg-red-500" : "bg-green-500";
  const Icon = type === "error" ? MdErrorOutline : LuCheck;

  return (
    <div
      className={`fixed top-6 right-6 z-50 ${bgColor} text-white px-4 py-3 rounded shadow-lg flex items-center gap-3`}
    >
      <Icon className="text-xl flex-shrink-0" />
      <span className="flex-1">{message}</span>
      <button onClick={onClose} className="font-bold ml-2 hover:opacity-75">
        ×
      </button>
    </div>
  );
};

export default Toast;
