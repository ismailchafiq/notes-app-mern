import React from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const PasswordInput = ({ value, onChange, placeholder }) => {
  const [isShowPassword, setIsShowPassword] = React.useState(false);

  const toggleShowPassword = () => setIsShowPassword(!isShowPassword);

  return (
    <div className="relative w-full">
      <input
        value={value}
        onChange={onChange}
        type={isShowPassword ? "text" : "password"}
        placeholder={placeholder || " Password"}
        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {isShowPassword ? (
        <FaRegEyeSlash
          size={22}
          className="text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-indigo-600 transition-colors"
          onClick={toggleShowPassword}
        />
      ) : (
        <FaRegEye
          size={22}
          className="text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-indigo-600 transition-colors"
          onClick={toggleShowPassword}
        />
      )}
    </div>
  );
};

export default PasswordInput;
