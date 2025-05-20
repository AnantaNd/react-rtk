import type * as React from 'react';
import {
  Database,
  Key,
  LayoutDashboard,
  LogOut,
  TerminalSquare,
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '../../ui/sidebar';

interface NavItem {
  title: string;
  icon: React.ElementType;
  href: string;
  isActive?: boolean;
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    href: '/',
    isActive: false,
  },
  {
    title: 'User',
    icon: Database,
    href: '/user',
    isActive: false,
  },
  {
    title: 'Activity Logs',
    icon: TerminalSquare,
    href: '/activity-log',
    isActive: false,
  },
  {
    title: 'Login',
    icon: Key,
    href: '/login',
    isActive: false,
  },
];

export function GlassSidebar() {
  return (
    <Sidebar className="border-r border-white/10 bg-white/50 backdrop-blur-lg">
      <SidebarHeader className="p-4 bg-white/60 backdrop-blur-lg">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500"></div>
          <h1 className="text-xl font-bold text-gray-800">GlassMorph</h1>
        </div>
      </SidebarHeader>
      <hr />
      <SidebarContent className="px-2 py-4 bg-white/60 backdrop-blur-lg">
        <div>
          {navItems.map(item => (
            <div key={item.title} className="mb-2">
              <a
                href={item.href}
                className={cn(
                  'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  'hover:bg-black/5',
                  'focus-visible:bg-black/5 focus-visible:outline-none',
                  item.isActive ? 'bg-black/10 text-gray-900' : 'text-gray-700'
                )}
              >
                <item.icon className="size-5" />
                <span>{item.title}</span>
              </a>
            </div>
          ))}
        </div>
      </SidebarContent>
      <SidebarFooter className="p-4 bg-white/60 backdrop-blur-lg">
        <div>
          <div>
            <a
              href="/logout"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-black/5 hover:text-red-700"
            >
              <LogOut className="size-5" />
              <span>Logout</span>
            </a>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
