import { Link, NavLink, Outlet } from "react-router-dom";
import { enabledModules } from "../modules";

export default function AppShell() {
  return (
    <div className="app-shell">
      <header>
        <Link to="/communities">
          Community Platform
        </Link>

        <nav aria-label="Main navigation">
          <NavLink to="/communities">
            Communities
          </NavLink>

          {enabledModules.map((module) => (
            <NavLink key={module.id} to={module.path}>
              {module.name}
            </NavLink>
          ))}
        </nav>
      </header>

      <div className="app-content">
        <Outlet />
      </div>

      <footer>
        <p>Community Platform © 2026</p>
      </footer>
    </div>
  );
}
