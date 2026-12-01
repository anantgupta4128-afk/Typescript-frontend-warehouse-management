import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import type { Role } from "./api";
import { useAuth } from "./auth";
import Layout from "./components/Layout";
import Login from "./pages/Login";

function RequireAuth() {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-6 text-slate-500">Loading…</p>;
  return user ? <Layout /> : <Navigate to="/login" replace />;
}

// UI-only convenience. The API enforces the real permissions.
function RequireRole({ roles }: { roles: Role[] }) {
  const { user } = useAuth();
  return user && roles.includes(user.role) ? <Outlet /> : <Navigate to="/" replace />;
}

function Page({ title }: { title: string }) {
  return <h1 className="text-xl font-semibold">{title}</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route path="/" element={<Page title="Warehouse map" />} />
        <Route path="/shuttle" element={<Page title="Shuttle status" />} />
        <Route element={<RequireRole roles={["admin", "auditor"]} />}>
          <Route path="/dashboard" element={<Page title="Dashboard" />} />
        </Route>
        <Route element={<RequireRole roles={["admin"]} />}>
          <Route path="/users" element={<Page title="User management" />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}