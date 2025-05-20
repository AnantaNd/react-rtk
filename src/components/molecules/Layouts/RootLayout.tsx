import { Outlet } from 'react-router-dom';
import { SidebarProvider, SidebarInset } from '../../ui/sidebar';
import { GlassSidebar } from './GlassSidebar';
import { GlassNavbar } from './GlassNavbar';

export default function RootLayout() {
  return (
    <div className="min-h-screen w-full ">
      <SidebarProvider>
        <GlassSidebar />
        <SidebarInset>
          <GlassNavbar />
          <div className="mt-16 w-full min-h-screen  backdrop-blur-lg px-6 py-4">
            <Outlet />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
