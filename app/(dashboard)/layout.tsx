'use client';

import { useState, useEffect } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Track whether the sidebar is expanded (pinned or hovered)
  // so the main content shifts accordingly
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  useEffect(() => {
    // Hydrate from localStorage so first render matches sidebar default
    setSidebarExpanded(localStorage.getItem('sidebarPinned') !== 'false');

    const handler = (e: CustomEvent<{ expanded: boolean }>) => {
      setSidebarExpanded(e.detail.expanded);
    };
    window.addEventListener('sidebar-state' as any, handler);
    return () => window.removeEventListener('sidebar-state' as any, handler);
  }, []);

  return (
    <TooltipProvider delayDuration={300}>
      <div className="min-h-screen bg-background">
        <AppSidebar />
        <main
          style={{ paddingLeft: sidebarExpanded ? 240 : 64 }}
          className="transition-[padding-left] duration-200 ease-in-out min-h-screen"
        >
          {children}
        </main>
      </div>
    </TooltipProvider>
  );
}
