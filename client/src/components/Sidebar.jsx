import { NavLink } from "react-router-dom";

const links = [
  { to: "/admin", label: "Dashboard", icon: "📊", end: true },
  { to: "/admin/resources", label: "Manage Resources", icon: "🏢" },
  { to: "/admin/bookings", label: "Manage Bookings", icon: "📋" },
  { to: "/admin/users", label: "Manage Users", icon: "👥" },
  { to: "/admin/maintenance", label: "Maintenance", icon: "🔧" },
  { to: "/admin/support", label: "Support Requests", icon: "💬" },
  { to: "/admin/analytics", label: "Analytics", icon: "📈" },
];

const Sidebar = () => {
  return (
    <aside className="sidebar" aria-label="Admin Navigation">
      <div className="sidebar-header-badge">
        <span className="sidebar-badge-dot" />
        <span className="sidebar-badge-text">ADMIN PORTAL</span>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}
          >
            <span className="sidebar-link-icon" aria-hidden="true">{link.icon}</span>
            <span className="sidebar-link-text">{link.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <span className="sidebar-footer-label">Campus System • Admin</span>
      </div>
    </aside>
  );
};

export default Sidebar;
