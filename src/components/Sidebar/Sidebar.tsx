import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">TaskFlow</h2>

      <nav className="sidebar-section">
        <p className="sidebar-title">MENU</p>

        <ul className="sidebar-list">
          <li className="active">Dashboard</li>
          <li>My Tasks</li>
          <li>Today</li>
          <li>Upcoming</li>
          <li>Completed</li>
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