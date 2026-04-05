'use client';

import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';

interface SidebarContextValue {
  isExpanded: boolean;
}

const SidebarContext = createContext<SidebarContextValue>({ isExpanded: true });

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(true);

  // Expose a way for the sidebar to push its state
  useEffect(() => {
    const handler = (e: CustomEvent<{ expanded: boolean }>) => {
      setIsExpanded(e.detail.expanded);
    };
    window.addEventListener('sidebar-state' as any, handler);
    return () => window.removeEventListener('sidebar-state' as any, handler);
  }, []);

  return (
    <SidebarContext.Provider value={{ isExpanded }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}
