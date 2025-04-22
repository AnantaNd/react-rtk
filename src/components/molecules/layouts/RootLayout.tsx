import type React from 'react';
import { GlassSidebar } from './GlassSidebar';
import { GlassNavbar } from './GlassNavbar';
import { SidebarProvider, SidebarInset } from '../../ui/sidebar';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <body className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <SidebarProvider>
        {/* <div className="flex min-h-screen"> */}
        <GlassSidebar />
        <SidebarInset className="flex flex-col">
          <GlassNavbar />
          <main className="flex-1 p-6">{children}</main>
        </SidebarInset>
        {/* </div> */}
      </SidebarProvider>
    </body>
  );
}
