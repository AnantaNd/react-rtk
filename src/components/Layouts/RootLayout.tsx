import { Outlet } from 'react-router-dom';

import { GlassSidebar } from './GlassSidebar';
import { GlassNavbar } from './GlassNavbar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function RootLayout() {
  return (
    <div className="min-h-screen w-full ">
      <SidebarProvider>
        <GlassSidebar />
        <SidebarInset>
          <GlassNavbar />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <div className="px-4 lg:px-6 pt-14">
                  <Outlet />
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
