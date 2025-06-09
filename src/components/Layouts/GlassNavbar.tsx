import { Home } from 'lucide-react';

import { SidebarTrigger } from '@/components/ui/sidebar';

export function GlassNavbar() {
  return (
    <header className="fixed top-0 z-40 min-w-full">
      <div className="border-b border-white/10 bg-white/60 backdrop-blur-lg">
        <div className="flex h-16 items-center justify-between px-4">
          {/* Left side - Sidebar trigger and breadcrumb */}
          <div className="flex items-center gap-4">
            <SidebarTrigger />

            <div className="flex items-center gap-2">
              <Home className="h-4 w-4 " />
              <h1 className="text-lg font-medium">Dashboard</h1>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
