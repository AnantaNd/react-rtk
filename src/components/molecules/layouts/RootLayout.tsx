import { Outlet } from 'react-router-dom';
import { GlassSidebar } from './GlassSidebar';
import { GlassNavbar } from './GlassNavbar';
import { SidebarProvider, SidebarInset } from '../../ui/sidebar';

export default function RootLayout() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <SidebarProvider>
        <GlassSidebar />
        <SidebarInset className="flex flex-col">
          <GlassNavbar />
          <main className="flex-1 p-6">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
