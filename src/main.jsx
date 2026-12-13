import React, { useState } from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

function Main() {
  const [darkMode, setDarkMode] = useState(false);

  function toggleTheme() {
    setDarkMode(!darkMode);
  }

  return (
    <div className={darkMode ? "dark-mode" : "light-mode"}>
      <App />
      
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Alterar tema"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);