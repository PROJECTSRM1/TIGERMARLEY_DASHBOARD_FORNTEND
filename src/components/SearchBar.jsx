import React from "react";
import "./SearchBar.css";

function SearchBar({ searchTerm, setSearchTerm, placeholder = "Search..." }) {
  return (
    <div className="search-bar-container">
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
