import { Sidebar } from './components/ui/Sidebar';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-[calc(100vh-theme(spacing.16))] overflow-hidden text-slate-900 bg-white">
      {/* Sidebar with fixed width */}
      <Sidebar />
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto scroll-smooth relative">
        {children}
      </main>
    </div>
  );
}
