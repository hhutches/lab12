import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

import { ModeProvider } from "./context/ModeContext.jsx";
import { ProfilesProvider } from "./context/ProfilesContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <ModeProvider>
        <ProfilesProvider>
          <App />
        </ProfilesProvider>
      </ModeProvider>
    </HashRouter>
  </React.StrictMode>
);