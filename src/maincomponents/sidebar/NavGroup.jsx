// NavGroup.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from './SidebarProvider';
import { useAppTranslation } from '../../hooks/use-translation';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function NavGroup({ items }) {
  const { setOpenMobile, open, isRTL, isMobile } = useSidebar();
  const location = useLocation();
  const { t } = useAppTranslation();
  const currentPath = location.pathname;

  return (
    <SidebarMenu>
      {items.map((item) => {
        const isActive =
          item.url === '/'
            ? currentPath === '/'
            : currentPath.startsWith(item.url);

        return (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip={t(`sidebar.${item.title.toLowerCase()}`)}
            >
              <Link
                to={item.url}
                onClick={() => {
                  if (isMobile) setOpenMobile(false);
                }}
                className={cn(
                  'flex items-center gap-3 w-full overflow-hidden',
                  isRTL ? 'flex-row-reverse' : 'flex-row'
                )}
              >
                {/* Icon — always visible, never jumps */}
                {item.icon && (
                  <item.icon
                    className={cn(
                      'h-5 w-5 flex-shrink-0 transition-colors duration-200',
                      isActive
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-500 dark:text-gray-400'
                    )}
                  />
                )}

                {/* 
                  ✅ Instead of conditional {open && <span>}, 
                  use opacity + max-width so it FADES smoothly
                  without causing a layout shift
                */}
                <span
                  className={cn(
                    'flex-1 text-sm truncate whitespace-nowrap',
                    'transition-all duration-300 ease-in-out',
                    open
                      ? 'opacity-100 max-w-full'
                      : 'opacity-0 max-w-0 overflow-hidden',
                    isActive
                      ? 'font-medium text-gray-900 dark:text-white'
                      : 'text-gray-600 dark:text-gray-300',
                    isRTL ? 'text-right' : 'text-left'
                  )}
                >
                  {t(`sidebar.${item.title.toLowerCase()}`)}
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}