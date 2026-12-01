import { NavLink, Outlet } from "react-router-dom";
import type { Role } from "../api";
import { useAuth } from "../auth";

const ALL: Role[] = ["admin", "auditor", "technician"];
const NAV: { to: string; label: string; roles: Role[] }[] = [
  { to: "/", label: "Warehouse map", roles: ALL },
  { to: "/shuttle", label: "Shuttle", roles: ALL },
  { to: "/dashboard", label: "Dashboard", roles: ["admin", "auditor"] },
  { to: "/users", label: "Users", roles: ["admin"] },
];

export default function Layout() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-lg font-semibold">Warehouse</span>
            <nav aria-label="Main" className="flex flex-wrap gap-1">
              {NAV.filter((n) => n.roles.includes(user.role)).map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === "/"}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-1.5 text-sm font-medium ${
                      isActive ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span data-testid="current-user">
              {user.username}{" "}
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs capitalize">{user.role}</span>
            </span>
            <button
              onClick={logout}
              className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-50"
            >
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}