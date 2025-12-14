import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "./styles/base/_variables.css"; 
import "./styles/base/_base.css";      

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);