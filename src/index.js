// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import { CookiesProvider } from "react-cookie";
import App from "./App";
import "./App.css";
// Get root container
const container = document.getElementById("root");
const root = createRoot(container);

// Render App with CookiesProvider and StrictMode for safety
root.render(
  <React.StrictMode>
    <CookiesProvider>
      <App />
    </CookiesProvider>
  </React.StrictMode>
);
