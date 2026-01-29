import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import NewsList from "./components/NewsList";

function App() {
  const [query, setQuery] = useState({});

  const handleSearch = (text) => {
    setQuery({ search: text });
  };

  const handleCategory = (category) => {
    setQuery({ category });
  };

  return (
    <div className="app-container">
      <Navbar onSearch={handleSearch} onCategory={handleCategory} />
      <NewsList query={query} />
    </div>
  );
}

export default App;