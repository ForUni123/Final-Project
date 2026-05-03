import {
  BarChart3,
  CalendarCheck,
  ClipboardList,
  Gauge,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/Button';

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Tasks', path: '/tasks', icon: ClipboardList },
  { label: 'Smart Schedule', path: '/smart-schedule', icon: Gauge },
  { label: "Today's Plan", path: '/today-plan', icon: CalendarCheck },
  { label: 'Evaluation', path: '/evaluation', icon: BarChart3 },
  { label: 'About Project', path: '/about', icon: Info }
];

export const AppLayout = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebar = (
    <aside className="flex h-full w-72 flex-col border-r border-zinc-200 bg-white">
      <div className="flex min-h-20 items-center justify-between border-b border-zinc-200 px-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">Final Project</p>
          <h1 className="text-lg font-bold leading-tight text-zinc-950">Smart Task Manager</h1>
        </div>
        <button className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-semibold transition ${
                  isActive ? 'bg-zinc-950 text-white' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-zinc-200 p-4">
        <p className="truncate text-sm font-medium text-zinc-900">{user?.email}</p>
        <p className="mb-3 text-xs text-zinc-500">Authenticated user workspace</p>
        <Button variant="secondary" className="w-full" icon={<LogOut size={16} />} onClick={logout}>
          Logout
        </Button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <div className="hidden fixed inset-y-0 left-0 z-30 lg:block">{sidebar}</div>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-40 bg-zinc-950/30 lg:hidden">
          <div className="h-full">{sidebar}</div>
        </div>
      ) : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-zinc-200 bg-white/95 px-4 backdrop-blur md:px-8">
          <button className="rounded-md p-2 text-zinc-700 hover:bg-zinc-100 lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-zinc-950">Priority-Based Scheduling Prototype</p>
            <p className="text-xs text-zinc-500">Firebase Auth, Firestore, React, TypeScript, Tailwind CSS</p>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
