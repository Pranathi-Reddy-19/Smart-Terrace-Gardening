// import React from "react";
// import { NavLink } from "react-router-dom";
// import './Sidebar.css';

// function Sidebar() {
//   return (
//     <div className="sidebar">
//       <h2 className="sidebar-title">🌿 Terrace Garden</h2>
//       <nav>
//         <NavLink to="/" exact activeClassName="active-link">
//           Home
//         </NavLink>
//         <NavLink to="/watering" activeClassName="active-link">
//           Watering
//         </NavLink>
//         <NavLink to="/fertilizer" activeClassName="active-link">
//           Fertilizer
//         </NavLink>
//         <NavLink to="/disease" activeClassName="active-link">
//           Disease Detection
//         </NavLink>
//         <NavLink to="/growth" activeClassName="active-link">
//           Growth Tracking
//         </NavLink>
//       </nav>
//     </div>
//   );
// }

// export default Sidebar;




import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    {
      path: "/",
      icon: "🏡",
      label: "Home",
      gradient: "from-green-400 to-teal-500"
    },
    {
      path: "/watering",
      icon: "💧",
      label: "Watering",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      path: "/fertilizer",
      icon: "🌱",
      label: "Fertilizer",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      path: "/disease",
      icon: "🔍",
      label: "Disease Detection",
      gradient: "from-orange-400 to-red-500"
    },
    {
      path: "/growth",
      icon: "📈",
      label: "Growth Tracking",
      gradient: "from-green-400 to-emerald-500"
    }
  ];

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Logo Section */}
      <div className="sidebar-logo">
        <div className="logo-icon">🌿</div>
        {!isCollapsed && (
          <div className="logo-text">
            <h2>Smart Garden</h2>
            <p>AI-Powered</p>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button 
        className="sidebar-toggle"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label="Toggle sidebar"
      >
        {isCollapsed ? '→' : '←'}
      </button>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
              title={item.label}
            >
              <div className="nav-icon">{item.icon}</div>
              {!isCollapsed && (
                <span className="nav-label">{item.label}</span>
              )}
              {isActive && <div className="active-indicator"></div>}
            </Link>
          );
        })}
      </nav>

      {/* Footer Section */}
      {!isCollapsed && (
        <div className="sidebar-footer">
          <div className="footer-card">
            <div className="footer-icon">✨</div>
            <p className="footer-text">AI Agent Active</p>
            <div className="status-indicator"></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;


