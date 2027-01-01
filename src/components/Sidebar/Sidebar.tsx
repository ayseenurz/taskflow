import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">TaskFlow</h2>

      <nav className="sidebar-section">
        <p className="sidebar-title">MENU</p>

        <ul className="sidebar-list">
          <li>
            <NavLink to="/" end>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/tasks">My Tasks</NavLink>
          </li>

          <li>
            <NavLink to="/today">Today</NavLink>
          </li>

          <li>
            <NavLink to="/upcoming">Upcoming</NavLink>
          </li>

          <li>
            <NavLink to="/completed">Completed</NavLink>
          </li>

          <li>
            <NavLink to="/calendar">Calendar</NavLink>
          </li>

          <li>
            <NavLink to="/analytics">Analytics</NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-section">
        <p className="sidebar-title">CATEGORIES</p>

        <ul className="sidebar-list">
          <li>Personal</li>
          <li>Work</li>
          <li>Development</li>
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;
