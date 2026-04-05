'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  Users,
  GitCompare,
  Dumbbell,
  BarChart3,
  LogOut,
  User,
  Pin,
  PinOff,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/athletes',  label: 'Athletes',  icon: Users },
  { href: '/compare',   label: 'Compare',   icon: GitCompare },
  { href: '/training',  label: 'Training',  icon: Dumbbell },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
];

const COLLAPSED_W = 64;
const EXPANDED_W  = 240;

export function AppSidebar() {
  const pathname = usePathname();
  const router   = useRouter();

  const [isPinned, setIsPinned] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate pinned state + user info from localStorage (client-only)
  useEffect(() => {
    setIsPinned(localStorage.getItem('sidebarPinned') !== 'false');
    setUsername(localStorage.getItem('authUsername') || '');
    setEmail(localStorage.getItem('authEmail') || '');
  }, []);

  const isExpanded = isPinned || isHovered;

  // Broadcast state change so the layout can adjust main content padding
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('sidebar-state', { detail: { expanded: isExpanded } })
    );
  }, [isExpanded]);

  const handleMouseEnter = () => {
    if (isPinned) return;
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (isPinned) return;
    leaveTimer.current = setTimeout(() => setIsHovered(false), 120);
  };

  const togglePin = () => {
    const next = !isPinned;
    setIsPinned(next);
    if (!next) setIsHovered(false);
    localStorage.setItem('sidebarPinned', String(next));
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUsername');
    localStorage.removeItem('authEmail');
    router.push('/auth/login');
  };

  return (
    <aside
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ width: isExpanded ? EXPANDED_W : COLLAPSED_W }}
      className="fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-in-out overflow-hidden"
    >
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-sidebar-border px-3">
        {/* Logo — hidden when collapsed */}
        {isExpanded ? (
          <Link href="/dashboard" className="flex items-center gap-2">
            <Logo />
          </Link>
        ) : (
          /* Centred chevron icon in collapsed state */
          <div className="flex w-full items-center justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <ChevronRight className="h-4 w-4 text-primary" />
            </div>
          </div>
        )}

        {/* Pin button — only when expanded */}
        {isExpanded && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={togglePin}
                className={cn(
                  'ml-2 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md transition-colors',
                  isPinned
                    ? 'bg-primary/10 text-primary hover:bg-primary/20'
                    : 'text-sidebar-foreground/50 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
                )}
              >
                {isPinned ? <Pin className="h-3.5 w-3.5" /> : <PinOff className="h-3.5 w-3.5" />}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              {isPinned ? 'Unpin sidebar' : 'Pin sidebar open'}
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* ── Nav ─────────────────────────────────────────────────────── */}
      <nav className="flex-1 space-y-0.5 px-2 py-3">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors',
                isExpanded ? 'gap-3' : 'justify-center',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {isExpanded && (
                <span className="overflow-hidden whitespace-nowrap">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── User ─────────────────────────────────────────────────────── */}
      <div className="flex-shrink-0 border-t border-sidebar-border p-2">
        {isExpanded ? (
          /* Expanded: avatar + name + logout button */
          <div className="flex items-center gap-3 rounded-lg p-2">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-sidebar-accent">
              <User className="h-4 w-4 text-sidebar-accent-foreground" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-sidebar-foreground">
                {username || 'Coach'}
              </p>
              {email && (
                <p className="truncate text-xs text-sidebar-foreground/60">{email}</p>
              )}
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  className="h-8 w-8 flex-shrink-0 text-sidebar-foreground/60 hover:text-sidebar-foreground"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Log out</TooltipContent>
            </Tooltip>
          </div>
        ) : (
          /* Collapsed: perfectly centred avatar with tooltip */
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center justify-center py-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-accent cursor-pointer">
                  <User className="h-4 w-4 text-sidebar-accent-foreground" />
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p className="font-medium">{username || 'Coach'}</p>
              {email && <p className="text-xs text-muted-foreground">{email}</p>}
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </aside>
  );
}
