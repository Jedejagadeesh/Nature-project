// src/Layout.jsx
import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import "./App.css";

export default function Layout() {
  return (
    <div className="app">
      {/* Topbar / Logo */}
      <header className="topbar">
        <h1 className="logo">🌱 EcoConnect</h1>
      </header>

      {/* Navbar */}
      <nav className="navbar">
        <ul>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/projects"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/community"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              EcoUnity🌿
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Page content */}
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
