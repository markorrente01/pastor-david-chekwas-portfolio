import { useState } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderOpen,
  Image,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic2,
  MessageSquareQuote,
  Newspaper,
  Settings2,
  UsersRound,
  X,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useAdminAuth } from "../../features/admin/auth/hooks/useAdminAuth";

// Retained temporarily for dashboard content that has not yet
// been migrated from its existing CSS classes.
import "./admin.css";

type AdminNavItem = {
  label: string;
  path: string;
  icon: LucideIcon;
};

type AdminNavGroup = {
  label: string;
  items: AdminNavItem[];
};

const navigation: AdminNavGroup[] = [
  {
    label: "WORKSPACE",
    items: [
      {
        label: "Overview",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "CONTENT",
    items: [
      { label: "Website pages", path: "/admin/pages", icon: FileText },
      { label: "Speaking topics", path: "/admin/speaking-topics", icon: Mic2 },
      { label: "Media library", path: "/admin/media", icon: Image },
      { label: "Events", path: "/admin/events", icon: CalendarDays },
      {
        label: "Testimonials",
        path: "/admin/testimonials",
        icon: MessageSquareQuote,
      },
      { label: "Insights", path: "/admin/insights", icon: Newspaper },
      { label: "Resources", path: "/admin/resources", icon: FolderOpen },
    ],
  },
    {
    label: "MANAGE",
    items: [
      { label: "Inquiries", path: "/admin/inquiries", icon: UsersRound },
      { label: "Profile", path: "/admin/profile", icon: UserRound },
      { label: "Settings", path: "/admin/settings", icon: Settings2 },
    ],
  },
];

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAdminAuth();

  const currentPage =
    navigation
      .flatMap((group) => group.items)
      .find((item) => item.path === location.pathname)?.label ??
    "Overview";

  async function handleLogout() {
    await logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#20201e]">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
          type="button"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex flex-col",
          "border-r border-white/5 bg-[#191a18] text-[#f5f3ed]",
          "transition-[width,transform] duration-200 ease-out",
          collapsed ? "w-[82px]" : "w-[258px]",
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        {/* Brand */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
          <NavLink
            aria-label="David Chekwas admin home"
            className="flex min-w-0 items-center gap-3"
            to="/admin/dashboard"
            onClick={() => setMobileOpen(false)}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-[#5b503b] text-[23px] font-semibold tracking-[-.08em]">
              D<span className="text-[#c99b42]">.</span>
            </span>

            {!collapsed && (
              <span className="flex min-w-0 flex-col gap-1">
                <strong className="whitespace-nowrap text-[11px] font-semibold tracking-[.13em]">
                  DAVID CHEKWAS
                </strong>
                <small className="text-[10px] tracking-[.18em] text-[#a7a49a]">
                  ADMIN STUDIO
                </small>
              </span>
            )}
          </NavLink>

          <button
            aria-label="Close navigation"
            className="grid size-8 place-items-center rounded-md text-[#a7a49a] transition-colors duration-150 hover:bg-white/10 hover:text-white lg:hidden"
            onClick={() => setMobileOpen(false)}
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        {/* Workspace */}
        <div className="mx-3 mt-5 flex items-center gap-3 rounded-lg border border-white/[0.07] bg-white/[0.035] p-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#c99b42]/15 text-xs font-semibold text-[#d6b36f]">
            DC
          </div>

          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-medium text-[#f0eee8]">
                  Personal workspace
                </p>
                <p className="mt-1 text-[11px] text-[#92928a]">
                  Administrator
                </p>
              </div>
              <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
            </>
          )}
        </div>

        {/* Navigation */}
        <nav
          aria-label="Admin navigation"
          className="
            min-h-0 flex-1 space-y-7 overflow-y-auto px-3 py-7
            scrollbar-none
            [-ms-overflow-style:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {navigation.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="mb-3 px-3 text-[10px] font-semibold tracking-[.16em] text-[#777970]">
                  {group.label}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map(({ label, path, icon: Icon }) => (
                  <NavLink
                    key={path}
                    title={collapsed ? label : undefined}
                    to={path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      [
                        "group flex min-h-10 items-center gap-3 rounded-lg px-3",
                        "text-[13px] transition-colors duration-150 ease-out",
                        collapsed ? "justify-center" : "",
                        isActive
                          ? "bg-[#c99b42]/12 text-[#e4c78f]"
                          : "text-[#aaa99f] hover:bg-white/[0.055] hover:text-white",
                      ].join(" ")
                    }
                  >
                    <Icon
                      aria-hidden="true"
                      size={18}
                      strokeWidth={1.8}
                      className="shrink-0"
                    />

                    {!collapsed && (
                      <>
                        <span className="min-w-0 flex-1">{label}</span>

                        {path === "/admin/inquiries" && (
                          <span className="grid size-5 place-items-center rounded-full bg-[#c99b42]/15 text-[10px] font-medium text-[#d6b36f]">
                            3
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div className="shrink-0 border-t border-white/[0.07] p-3">
          <a
            className={[
              "mb-3 flex min-h-10 items-center gap-3 rounded-lg px-3",
              "text-[12px] text-[#aaa99f] transition-colors duration-150",
              "hover:bg-white/[0.055] hover:text-white",
              collapsed ? "justify-center" : "",
            ].join(" ")}
            href="/"
            rel="noreferrer"
            target="_blank"
            title={collapsed ? "View website" : undefined}
          >
            <ArrowUpRight size={17} strokeWidth={1.8} />
            {!collapsed && <span>View website</span>}
          </a>

          <div
            className={[
              "flex items-center gap-3 rounded-lg bg-white/[0.04] p-2",
              collapsed ? "flex-col justify-center" : "",
            ].join(" ")}
          >
            <div className="grid size-9 shrink-0 place-items-center rounded-full bg-[#c99b42]/15 text-xs font-semibold text-[#d6b36f]">
              DC
            </div>

            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-medium text-[#f0eee8]">
                  {user?.displayName ?? "Administrator"}
                </p>
                <p className="truncate text-[10px] text-[#92928a]">
                  {user?.email ?? "Owner account"}
                </p>
              </div>
            )}

            <button
              aria-label="Sign out"
              className="grid size-8 shrink-0 place-items-center rounded-md text-[#99968e] transition-colors duration-150 hover:bg-[#302822] hover:text-[#e0b7a7]"
              onClick={() => void handleLogout()}
              title="Sign out"
              type="button"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>

        {/* Collapse control */}
        <button
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-[88px] hidden size-7 place-items-center rounded-full border border-[#dedbd2] bg-white text-[#77746d] shadow-sm transition-colors hover:text-[#20201e] lg:grid"
          onClick={() => setCollapsed((value) => !value)}
          type="button"
        >
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </aside>

      {/* Main workspace */}
      <div
        className={[
          "min-h-screen transition-[margin] duration-200 ease-out",
          collapsed ? "lg:ml-[82px]" : "lg:ml-[258px]",
        ].join(" ")}
      >
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-[#eae8e2] bg-[#f7f6f2]/95 px-5 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <button
              aria-label="Open navigation"
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#e7e4dc] bg-white text-[#55534d] transition-colors hover:bg-[#f0eee8] lg:hidden"
              onClick={() => setMobileOpen(true)}
              type="button"
            >
              <Menu size={19} />
            </button>

            <div className="flex min-w-0 items-center gap-2 text-[13px]">
              <span className="hidden text-[#96938b] sm:inline">
                Workspace
              </span>
              <span className="hidden text-[#c6c2b8] sm:inline">/</span>
              <strong className="truncate font-semibold text-[#33322d]">
                {currentPage}
              </strong>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <span className="hidden items-center gap-2 text-[11px] text-[#85837d] sm:flex">
              <span className="size-1.5 rounded-full bg-amber-500" />
              Preview environment
            </span>

            <button
              aria-label="Notifications"
              className="relative grid size-9 place-items-center rounded-lg text-[#77746d] transition-colors hover:bg-[#eeece5] hover:text-[#20201e]"
              type="button"
            >
              <Bell size={18} strokeWidth={1.8} />
              <span className="absolute right-[8px] top-[7px] size-1.5 rounded-full bg-[#c99b42]" />
            </button>

            <div className="grid size-8 place-items-center rounded-full bg-[#e9e1d0] text-[11px] font-semibold text-[#6d5937]">
              DC
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-120px)] px-5 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eae8e2] px-5 py-5 text-[10px] tracking-[.08em] text-[#96938b] sm:px-8">
          <span>
            DAVID CHEKWAS <span className="text-[#c99b42]">·</span> ADMIN STUDIO
          </span>
          <span className="tracking-normal">
            Content management, made simple.
          </span>
        </footer>
      </div>
    </div>
  );
}
