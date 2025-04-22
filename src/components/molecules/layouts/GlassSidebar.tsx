import type * as React from 'react';
import {
  Home,
  LayoutDashboard,
  Settings,
  Users,
  FileText,
  Mail,
  LogOut,
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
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
    href: '/dashboard',
    isActive: true,
  },
  {
    title: 'Home',
    icon: Home,
    href: '/',
  },
  {
    title: 'Users',
    icon: Users,
    href: '/users',
  },
  {
    title: 'Documents',
    icon: FileText,
    href: '/documents',
  },
  {
    title: 'Messages',
    icon: Mail,
    href: '/messages',
  },
  {
    title: 'Settings',
    icon: Settings,
    href: '/settings',
  },
];

export function GlassSidebar() {
  return (
    <Sidebar className="border-r border-white/10 bg-white/5 backdrop-blur-md">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500"></div>
          <h1 className="text-xl font-bold text-gray-800">GlassMorph</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2">
        <SidebarMenu>
          {navItems.map(item => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={item.isActive}
                className={cn(
                  'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  'hover:bg-black/5',
                  'focus-visible:bg-black/5 focus-visible:outline-none',
                  'data-[active=true]:bg-black/10 data-[active=true]:text-gray-900'
                )}
              >
                <a href={item.href}>
                  <item.icon className="size-5" />
                  <span>{item.title}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-black/5 hover:text-red-700"
            >
              <a href="/logout">
                <LogOut className="size-5" />
                <span>Logout</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
