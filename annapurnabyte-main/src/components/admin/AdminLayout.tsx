import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Newspaper, Mail, LogOut, Users } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/admin", label: "Inquiries", icon: Mail, exact: true },
  { to: "/admin/blog", label: "Blog Posts", icon: Newspaper, exact: false },
  { to: "/admin/applications", label: "Applications", icon: Users, exact: false },
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const isActive = (to: string, exact: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#0B1121] flex">
      <aside className="w-64 shrink-0 border-r border-neutral-200 dark:border-white/10 flex flex-col">
        <div className="p-6 border-b border-neutral-200 dark:border-white/10">
          <Link to="/admin" className="flex items-center gap-2">
            <LayoutDashboard size={20} className="text-himalaya-blue dark:text-blue-400" />
            <span className="font-heading font-bold text-lg text-neutral-900 dark:text-white">
              Admin
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to, item.exact);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-himalaya-blue/10 dark:bg-blue-400/10 text-himalaya-blue dark:text-blue-400"
                    : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-neutral-200 dark:border-white/10">
          <div className="px-4 py-2 text-xs text-neutral-500 truncate">{admin?.email}</div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
          >
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-10">{children}</div>
      </main>
    </div>
  );
};
