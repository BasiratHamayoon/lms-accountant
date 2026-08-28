import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from './SidebarProvider';
import { useAppTranslation } from '../../hooks/use-translation';
import { SIDEBAR_CONSTANTS } from '../../data/Constants';
import { ChevronDown } from 'lucide-react';

export function NavSection({ section }) {
  const { setOpenMobile, open, isRTL } = useSidebar();
  const location = useLocation();
  const { t } = useAppTranslation();
  const currentPath = location.pathname;
  
  // State for collapsed/expanded sections
  const [isExpanded, setIsExpanded] = useState(true);
  
  const toggleSection = () => {
    if (section.title) { // Only collapsible for sections with title
      setIsExpanded(!isExpanded);
    }
  };

  // If section has no title, render items directly
  if (!section.title) {
    return (
      <SidebarMenu>
        {section.items.map((item) => {
          const isActive = currentPath === item.url;
          const colorConfig = SIDEBAR_CONSTANTS.COLORS[item.title] || SIDEBAR_CONSTANTS.COLORS.Settings;
          const iconColorClass = isActive ? colorConfig.active : colorConfig.normal;
          
          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                asChild 
                isActive={isActive}
                tooltip={t(`sidebar.${item.title.toLowerCase()}`)}
                className="group relative"
              >
                <Link 
                  to={item.url} 
                  onClick={() => setOpenMobile(false)}
                  className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'} w-full`}
                >
                  {item.icon && (
                    <div className={`flex-shrink-0 ${SIDEBAR_CONSTANTS.ICON.CONTAINER_SIZE.EXPANDED} rounded-xl flex items-center justify-center ${iconColorClass}`}>
                      <item.icon className={SIDEBAR_CONSTANTS.ICON.SIZE.EXPANDED} />
                    </div>
                  )}
                  {open && (
                    <span className={`flex-1 font-medium ${isRTL ? 'text-left' : ''}`}>
                      {t(`sidebar.${item.title.toLowerCase()}`)}
                    </span>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    );
  }

  // Get section color config - match with existing colors
  const sectionColorConfig = section.title === 'hrGroup' 
    ? SIDEBAR_CONSTANTS.COLORS.Staff // Green color
    : section.title === 'accountGroup' 
      ? SIDEBAR_CONSTANTS.COLORS.Salary // Indigo color
      : SIDEBAR_CONSTANTS.COLORS.Dashboard; // Blue color for Teacher (changed from Courses)
  
  const sectionIconColorClass = sectionColorConfig.normal;

  // For sections with title (collapsible)
  return (
    <div key={section.id}>
      {open && (
        <div className="px-1">
          <button
            onClick={toggleSection}
            className={`flex items-center gap-3 rounded-lg p-3 text-sm outline-hidden transition-all duration-200 ${isRTL ? 'flex-row-reverse' : 'flex-row'} w-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus-visible:ring-2 active:bg-gray-100 dark:active:bg-gray-800`}
          >
            {section.icon && (
              <div className={`flex-shrink-0 ${SIDEBAR_CONSTANTS.ICON.CONTAINER_SIZE.EXPANDED} rounded-xl flex items-center justify-center ${sectionIconColorClass}`}>
                <section.icon className={SIDEBAR_CONSTANTS.ICON.SIZE.EXPANDED} />
              </div>
            )}
            <span className={`flex-1 font-medium text-left ${isRTL ? 'text-left' : ''}`}>
              {t(`sidebar.${section.title}`)}
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 0 : -90 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="flex-shrink-0"
            >
              <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </motion.div>
          </button>
        </div>
      )}
      
      {/* Section Items */}
      <AnimatePresence>
        {open && isExpanded ? (
          <motion.div
            key={`${section.id}-items`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: "auto", 
              opacity: 1,
              transition: {
                height: { duration: 0.3, ease: "easeInOut" },
                opacity: { duration: 0.2, delay: 0.05 }
              }
            }}
            exit={{ 
              height: 0, 
              opacity: 0,
              transition: {
                height: { duration: 0.2, ease: "easeInOut" },
                opacity: { duration: 0.1 }
              }
            }}
            className="overflow-hidden"
          >
            <SidebarMenu>
              {section.items.map((item) => {
                const isActive = currentPath === item.url;
                const colorConfig = SIDEBAR_CONSTANTS.COLORS[item.title] || SIDEBAR_CONSTANTS.COLORS.Settings;
                const iconColorClass = isActive ? colorConfig.active : colorConfig.normal;
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      tooltip={t(`sidebar.${item.title.toLowerCase()}`)}
                      className="group relative"
                    >
                      <Link 
                        to={item.url} 
                        onClick={() => setOpenMobile(false)}
                        className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'} w-full`}
                      >
                        {item.icon && (
                          <div className={`flex-shrink-0 ${SIDEBAR_CONSTANTS.ICON.CONTAINER_SIZE.EXPANDED} rounded-xl flex items-center justify-center ${iconColorClass}`}>
                            <item.icon className={SIDEBAR_CONSTANTS.ICON.SIZE.EXPANDED} />
                          </div>
                        )}
                        {open && (
                          <span className={`flex-1 font-medium ${isRTL ? 'text-left' : ''}`}>
                            {t(`sidebar.${item.title.toLowerCase()}`)}
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </motion.div>
        ) : !open ? (
          // When sidebar is collapsed, show items without animation
          <SidebarMenu>
            {section.items.map((item) => {
              const isActive = currentPath === item.url;
              const colorConfig = SIDEBAR_CONSTANTS.COLORS[item.title] || SIDEBAR_CONSTANTS.COLORS.Settings;
              const iconColorClass = isActive ? colorConfig.active : colorConfig.normal;
              
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={isActive}
                    tooltip={t(`sidebar.${item.title.toLowerCase()}`)}
                    className="group relative"
                  >
                    <Link 
                      to={item.url} 
                      onClick={() => setOpenMobile(false)}
                      className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'} w-full`}
                    >
                      {item.icon && (
                        <div className={`flex-shrink-0 ${SIDEBAR_CONSTANTS.ICON.CONTAINER_SIZE.EXPANDED} rounded-xl flex items-center justify-center ${iconColorClass}`}>
                          <item.icon className={SIDEBAR_CONSTANTS.ICON.SIZE.EXPANDED} />
                        </div>
                      )}
                      {open && (
                        <span className={`flex-1 font-medium ${isRTL ? 'text-left' : ''}`}>
                          {t(`sidebar.${item.title.toLowerCase()}`)}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        ) : null}
      </AnimatePresence>
    </div>
  );
}