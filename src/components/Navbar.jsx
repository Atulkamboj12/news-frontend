import { useState } from "react";

function Navbar({ onSearch, onCategory }) {
  const [text, setText] = useState("");

  const handleSearch = () => {
    if (text.trim() !== "") {
      onSearch(text);
    }
  };

  return (
    <header className="navbar">
      <h1>📰 News Aggregator</h1>

      <div className="nav-controls">
        <input
          type="text"
          placeholder="Search news..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="categories">
        <button onClick={() => onCategory("general")}>General</button>
        <button onClick={() => onCategory("sports")}>Sports</button>
        <button onClick={() => onCategory("business")}>Business</button>
        <button onClick={() => onCategory("world")}>Politics</button>
      </div>
    </header>
  );
}

export default Navbar;