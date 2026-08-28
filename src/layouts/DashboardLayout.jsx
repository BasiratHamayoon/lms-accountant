// DashboardLayout.jsx
import { HeaderBar } from '@maincomponents/headerbar/HeaderBar';
import AppSidebar from '@maincomponents/sidebar/Index';
import { SidebarProvider, useSidebar } from '@maincomponents/sidebar/SidebarProvider';
import { Outlet } from 'react-router-dom';
import { useAppTranslation } from '../hooks/use-translation';

function DashboardLayoutContent() {
  const { isRTL } = useAppTranslation();

  return (
    // ✅ Remove manual flex layout — let the sidebar provider handle spacing
    <div
      className={`flex h-screen w-full overflow-hidden ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <AppSidebar />

      {/* 
        ✅ Remove the dynamic lg:pl-64 / lg:pl-20 padding.
        The SidebarProvider's peer/group CSS handles this automatically
        through the sidebar's own width transition.
      */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <HeaderBar />
        <main className="flex-1 overflow-auto bg-gray-50/50 dark:bg-gray-900/50">
          <div className="p-4 lg:p-6 w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  return (
    <SidebarProvider>
      <DashboardLayoutContent />
    </SidebarProvider>
  );
}