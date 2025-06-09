import type React from 'react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, LogOut, Settings } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar';

interface NavItemChild {
  title: string;
  href: string;
  isActive?: boolean;
  icon: string;
}

interface NavItem {
  title: string;
  icon: string;
  href: string;
  isActive?: boolean;
  children?: NavItemChild[];
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    icon: 'mage:dashboard-bar-notification',
    href: '/',
  },

  {
    title: 'Commerce',
    icon: 'fluent-mdl2:shop-server',
    href: '/commerce',
    children: [
      {
        title: 'Internet Package',
        href: '/internet-package',
        icon: 'bi:wifi',
      },
      {
        title: 'Shop Management',
        href: '/shop-management',
        icon: 'mingcute:store-line',
      },
      {
        title: 'Promo Engine',
        href: '/promo-engine',
        icon: 'lsicon:badge-promotion-outline',
      },
    ],
  },
];

export function GlassSidebar() {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>(
    {}
  );
  const location = useLocation();
  console.log(location.pathname);

  const toggleExpand = (title: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <Sidebar className="border-r bg-background backdrop-blur-lg">
      <SidebarHeader className=" bg-background backdrop-blur-lg">
        <div className="flex items-center ">
          <img src="/vite.svg" alt="logo" className="pt-2" />
        </div>
      </SidebarHeader>
      <hr className="border-white/20" />
      <SidebarContent className="px-2 py-4 bg-background backdrop-blur-lg">
        <div>
          {navItems.map(item => (
            <div key={item.title} className="mb-2">
              {item.children ? (
                <div>
                  <button
                    onClick={() => toggleExpand(item.title)}
                    className={cn(
                      'font-bold group flex w-full items-center justify-between gap-3 -lg px-3 py-2 text-sm  transition-colors',
                      'hover:bg-black/5',
                      'focus-visible:bg-black/5 focus-visible:outline-none',
                      item.href == location.pathname
                        ? 'bg-black/10 text-gray-900'
                        : 'text-gray-700'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span>{item.title}</span>
                    </div>
                    <ChevronDown
                      className={cn(
                        'size-4 transition-transform duration-200',
                        expandedItems[item.title] && 'rotate-180'
                      )}
                    />
                  </button>

                  {expandedItems[item.title] && (
                    <div className="mt-1 ml-4 pl-2  border-gray-200">
                      {item.children.map(child => (
                        <Link
                          key={child.title}
                          to={child.href}
                          className={cn(
                            'flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-black/5 focus-visible:bg-black/5 focus-visible:outline-none ',
                            child.href == location.pathname
                              ? 'bg-black/10 text-gray-900'
                              : 'text-gray-600'
                          )}
                        >
                          <span>{child.title} </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={item.href}
                  className={cn(
                    'group flex items-center gap-3 -lg px-3 py-2 text-sm font-medium transition-colors',
                    'hover:bg-black/5',
                    'focus-visible:bg-black/5 focus-visible:outline-none',
                    item.href == location.pathname
                      ? 'bg-black/10 text-gray-900'
                      : 'text-gray-700'
                  )}
                >
                  <span>{item.title}</span>
                </Link>
              )}
            </div>
          ))}
        </div>
      </SidebarContent>
      <SidebarFooter className="p-4 bg-white/60 backdrop-blur-lg">
        <div>
          <Link
            to="/logout"
            className="flex w-full items-center gap-3 -lg px-3 py-2 text-sm font-medium"
          >
            <Settings className="size-5" />
            <span>Settings</span>
          </Link>
        </div>
        <div>
          <Link
            to="/logout"
            className="flex w-full items-center gap-3 -lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-black/5 hover:text-red-700"
          >
            <LogOut className="size-5" />
            <span>Logout</span>
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
