'use client';

import AppSidebar from '@/src/components/layout/AppSidebar';
import AppHeader from '@/src/components/layout/AppHeader';

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <AppSidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <AppHeader />
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-emerald-50">
          {children}
        </main>
      </div>
    </div>
  );
}
