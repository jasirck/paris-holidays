import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  Globe2,
  MessageSquareQuote,
  Settings,
  ExternalLink,
  Menu,
  X,
  Database,
} from 'lucide-react';
import { useTravelData } from '../../context/TravelDataContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/inquiries', label: 'Inquiries', icon: Inbox, end: false },
  { to: '/admin/packages', label: 'Packages', icon: Briefcase, end: false },
  { to: '/admin/destinations', label: 'Destinations', icon: Globe2, end: false },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquareQuote, end: false },
  { to: '/admin/settings', label: 'Settings', icon: Settings, end: false },
] as const;

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/admin/inquiries')) return 'Customer Inquiries';
  if (pathname.startsWith('/admin/packages')) return 'Holiday Packages';
  if (pathname.startsWith('/admin/destinations')) return 'Destinations';
  if (pathname.startsWith('/admin/reviews')) return 'Guest Reviews';
  if (pathname.startsWith('/admin/settings')) return 'Settings & Data';
  return 'Dashboard Overview';
}

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { inquiries } = useTravelData();
  const location = useLocation();
  const newInquiryCount = inquiries.filter((i) => i.status === 'New').length;
  const pageTitle = getPageTitle(location.pathname);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between gap-2">
        <Link
          to="/admin"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
        >
          <span className="bg-white rounded-lg p-1.5 inline-flex items-center justify-center shrink-0">
            <img
              src="/paris_logo.png"
              alt="PARiS Holidays"
              width={60}
              height={40}
              className="h-7 w-auto object-contain"
            />
          </span>
          <div className="text-left min-w-0">
            <span className="text-sm font-semibold font-heading text-white block leading-tight">
              Admin console
            </span>
            <span className="text-[11px] text-gray-300 block">PARiS Holidays</span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden min-w-10 min-h-10 flex items-center justify-center text-gray-300 hover:text-white rounded-lg cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto" aria-label="Admin Navigation">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between gap-3 px-3 min-h-10 rounded-lg text-sm font-medium border-l-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? 'bg-white/10 text-white border-red-brand'
                    : 'text-gray-300 border-transparent hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.to === '/admin/inquiries' && newInquiryCount > 0 && (
                <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-white text-navy-primary tabular-nums shrink-0">
                  {newInquiryCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-3 text-left">
        <div className="p-3 rounded-xl bg-white/10 text-xs text-gray-200 space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-white">
            <Database className="w-3.5 h-3.5 text-red-subtle shrink-0" aria-hidden="true" />
            <span>Local Demo Storage</span>
          </div>
          <p className="text-[11px] text-gray-300 leading-relaxed">
            Changes sync immediately to this browser. Connect a backend API for shared persistence.
          </p>
        </div>

        <Link
          to="/"
          className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          <span>View Live Website</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas-soft flex text-text-primary">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-navy-deep text-white sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex bg-navy-deep/70 backdrop-blur-sm anim-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSidebarOpen(false);
          }}
        >
          <aside className="w-72 max-w-[85vw] bg-navy-deep text-white h-full shadow-elevated">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-border-gray px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden min-w-11 min-h-11 -ml-2 flex items-center justify-center text-navy-primary hover:bg-canvas-soft rounded-lg cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="text-left min-w-0">
              <div className="text-xs font-medium text-text-muted">
                PARiS Holidays
              </div>
              <h1 className="text-lg font-semibold font-heading text-navy-primary truncate leading-tight">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-light text-navy-primary text-xs font-semibold border border-navy-primary/15">
              Demo Mode
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-lg text-xs font-bold text-navy-primary hover:bg-canvas-soft border border-border-gray transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Live Site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
