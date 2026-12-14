import { useState } from 'react'
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  ExternalLink,
  Folder,
  Gamepad2,
  LayoutDashboard,
  Library,
  LifeBuoy,
  Lightbulb,
  LogOut,
  Menu,
  Rocket,
  Users,
  Wrench,
  X,
} from 'lucide-react'
import Logo from '@/components/common/Logo/Logo'
import Avatar from '@/components/common/Avatar/Avatar'
import Drawer from '@/components/modal/Drawer/Drawer'
import IconButton from '@/components/buttons/IconButton/IconButton'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'

const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Games', to: '/admin/games', icon: Gamepad2 },
  { label: 'Categories', to: '/admin/categories', icon: Folder },
  { label: 'Collections', to: '/admin/collections', icon: Library },
  { label: 'Guides', to: '/admin/guides', icon: BookOpen },
  { label: 'Fix Center', to: '/admin/fixes', icon: Wrench },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Reports', to: '/admin/reports', icon: AlertTriangle },
  { label: 'Unban Requests', to: '/admin/unban-requests', icon: LifeBuoy },
  { label: 'Suggestions', to: '/admin/suggestions', icon: Lightbulb },
  { label: 'Steam Free', to: '/admin/steam-free', icon: Rocket },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
]

function NavItems() {
  return (
    <nav className="flex flex-col gap-1" aria-label="Admin navigation">
      {ADMIN_NAV_ITEMS.map(({ label, to, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              'flex cursor-pointer items-center gap-3 rounded-md px-3.5 py-2.5 text-body-sm font-medium transition-all duration-150',
              isActive
                ? 'bg-primary/10 text-primary shadow-[inset_0_0_0_1px_rgba(42,169,224,0.25)]'
                : 'text-on-surface-muted hover:bg-surface-raised hover:text-on-surface'
            )
          }
        >
          <Icon className="size-4.5" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

function SidebarContent({ onNavigate }) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <Logo
        to="/"
        onClick={onNavigate}
        className="self-start"
        aria-label="Back to Void Games site"
      />

      <NavItems />

      <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-md px-3.5 py-2 text-body-sm text-on-surface-muted transition-colors hover:bg-surface-raised hover:text-on-surface"
        >
          <ExternalLink className="size-4.5" />
          View site
        </Link>
        <div className="flex items-center justify-between gap-3 rounded-md border border-border px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar src={user?.avatar} name={user?.name} size="sm" />
            <span className="min-w-0">
              <span className="block truncate text-body-sm font-medium text-on-surface">
                {user?.name}
              </span>
              <span className="block text-body-xs text-primary">Admin</span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            aria-label="Sign out"
            title="Sign out"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-md border border-border text-on-surface-muted transition-colors hover:border-danger/50 hover:text-danger"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

function AdminHeader({ onMenuClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 border-b border-border bg-surface/95 backdrop-blur-xl flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-3">
        <IconButton
          label="Open admin menu"
          onClick={onMenuClick}
          className="lg:hidden"
          aria-expanded="false"
        >
          <Menu className="size-5" />
        </IconButton>
        <Logo />
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden sm:block text-body-sm text-on-surface-muted font-medium">Admin Panel</span>
      </div>
    </header>
  )
}

function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-neutral">
      <AdminHeader onMenuClick={() => setMobileOpen(true)} />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-surface lg:block pt-14">
        <SidebarContent />
      </aside>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="Admin Panel"
        side="left"
        className="w-72 max-w-[85vw] bg-surface"
      >
        <SidebarContent onNavigate={() => setMobileOpen(false)} />
      </Drawer>

      <div className="lg:pl-64 pt-14">
        <main className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout