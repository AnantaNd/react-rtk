import { Outlet } from 'react-router-dom';
import { GlassSidebar } from './GlassSidebar';
import { GlassNavbar } from './GlassNavbar';
import { SidebarProvider, SidebarInset } from '../../ui/sidebar';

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
