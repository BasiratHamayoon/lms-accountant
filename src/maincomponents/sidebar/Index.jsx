// AppSidebar/Index.jsx
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail
} from './SidebarProvider';
import { NavGroup } from './NavGroup';
import { accountantSidebarData } from '../../data/sidebar';
import { useSidebar } from './SidebarProvider';
import logo from '../../assets/sidebar/logo.png';
import { SIDEBAR_CONSTANTS } from '../../data/Constants';

function AppSidebar({ ...props }) {
  const { open, isRTL } = useSidebar();

  const logoText = {
    primary:   isRTL ? 'نظام إدارة التعلم'  : SIDEBAR_CONSTANTS.LOGO.TEXT.EXPANDED.primary,
    secondary: isRTL ? 'البوابة الإدارية'    : SIDEBAR_CONSTANTS.LOGO.TEXT.EXPANDED.secondary
  };

  return (
    <Sidebar
      collapsible={SIDEBAR_CONSTANTS.COLLAPSIBLE.ICON}
      variant={SIDEBAR_CONSTANTS.VARIANTS.FLOATING}
      // ✅ Single source of truth for the width transition
      className={`
        transition-[width] duration-300 ease-in-out will-change-[width]
        ${open ? 'w-64' : 'w-[70px]'}
      `}
      {...props}
    >
      <SidebarHeader>
        <div
          className={`
            flex items-center p-4 overflow-hidden
            transition-all duration-300 ease-in-out
            ${open ? 'gap-3' : 'justify-center'}
            ${isRTL ? 'flex-row-reverse' : 'flex-row'}
          `}
        >
          {/* Logo image — fixed size, no jump */}
          <div className="flex-shrink-0 flex items-center justify-center w-10 h-10">
            <img
              src={logo}
              alt="LMS Logo"
              className="w-10 h-10 rounded-lg object-contain"
            />
          </div>

          {/* Text fades in/out smoothly */}
          <div
            className={`
              flex flex-col overflow-hidden
              transition-all duration-300 ease-in-out
              ${open ? 'opacity-100 max-w-[160px]' : 'opacity-0 max-w-0'}
              ${isRTL ? 'text-right' : 'text-left'}
            `}
          >
            <span className="font-bold text-lg text-gray-900 dark:text-white whitespace-nowrap">
              {logoText.primary}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
              {logoText.secondary}
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <NavGroup items={accountantSidebarData.navItems} />
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}

export default AppSidebar;