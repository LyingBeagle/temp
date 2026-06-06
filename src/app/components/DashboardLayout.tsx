import { useState, useEffect } from "react";
import { Outlet, NavLink } from "react-router";
import { LayoutDashboard, Grid3x3, Bot, FileText, Settings, Menu, X } from "lucide-react";

export function DashboardLayout() {
  const [time, setTime] = useState(new Date());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Panel Principal" },
    { path: "/grid", icon: Grid3x3, label: "Monitor de Grilla" },
    { path: "/simulation", icon: Bot, label: "Simulación" },
    { path: "/reports", icon: FileText, label: "Reportes" },
    { path: "/settings", icon: Settings, label: "Configuración" },
  ];

  return (
    <div className="h-screen w-screen flex bg-[#F5F5F5] overflow-hidden">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#212121] text-white flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-lg">AutoStore</h2>
            <p className="text-xs text-white/60">Forus S.A. · Neogística</p>
          </div>
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${
                  isActive
                    ? "bg-white/10 text-white before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-[#E53935] before:rounded-r"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 text-xs text-white/40">
          <p>Santiago, Chile</p>
          <p className="mt-1">v2.4.1 · NVIDIA Omniverse</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#E0E0E0] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-semibold text-lg">AutoStore Monitor</h1>
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 bg-[#F9A825] text-[#212121] rounded-full text-sm">
              Turno Diurno — Picking
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:block text-sm tabular-nums">
              {time.toLocaleString("es-CL", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
              })}
            </div>
            <div className="w-10 h-10 rounded-full bg-[#E53935] flex items-center justify-center text-white font-semibold">
              OP
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
