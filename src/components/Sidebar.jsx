import { LayoutDashboard, MapPin, Bookmark, Moon, Sun } from "lucide-react";
import React from "react";
import "./Sidebar.css"

function Sidebar({ active, setActive, open, close, theme, onToggleTheme }) {
  const items = [
    { id: "overview", icon: LayoutDashboard, label: "Dashboard" },
    { id: "explore", icon: MapPin, label: "Explore" },
    { id: "saved", icon: Bookmark, label: "Saved places" },
  ];
  
  return (
    <>
      
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      
        <nav className="side-nav" aria-label="Main navigation">
          {items.map(({ id, icon: Icon, label }) => (
            <button key={id} title={label} aria-label={label}
              className={`nav-button ${active === id ? "active" : ""}`}
              onClick={() => { setActive(id); close(); }}>
              <Icon size={19} />
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
            className="theme-toggle"
            type="button"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            onClick={onToggleTheme}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar

