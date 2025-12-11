import React from "react";
import ProfilInfo from "../Cards/ProfilInfo";
import { useNavigate, useLocation } from "react-router-dom";
import SearchBar from "../Searchbar.jsx/SearchBar";

const Navbar = ({ userInfo,searchNote}) => {
  const [searchQuery, setSearchQuery] = React.useState("");
  const navigate = useNavigate();
  const location = useLocation();   // 👈 باش نعرفو فين واقفين دابا

  const onLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSearch = () => {
    searchNote(searchQuery);
  };
  const onClearSearch = () => {
    setSearchQuery("");
  };

  // ⛔ مايبانش ProfilInfo ف login و signup
  const hideProfile =
    location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div>
      <div className="bg-white flex items-center justify-between px-7 py-4 drop-shadow">
        <div className="text-2xl font-bold text-indigo-600">Remind Me</div>

        {/* search bar غير ف dashboard */}
        {!hideProfile && (
          <SearchBar
            value={searchQuery}
            onChange={({ target }) => setSearchQuery(target.value)}
            handleSearch={handleSearch}
            onClearSearch={onClearSearch}
          />
        )}

        {/* avatar + logout غير ف dashboard */}
        {!hideProfile && <ProfilInfo userInfo={userInfo} onLogout={onLogout} />}
      </div>
    </div>
  );
};

export default Navbar;
