import { FaSearch } from "react-icons/fa";
import { useState } from "react";
import "./SearchBar.css";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-bar">
      <input
        className="search-input"
        type="text"
        placeholder="Search here"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {/* <FaSearch className="search-button" /> */}
    </div>
  );
};

export default SearchBar;
