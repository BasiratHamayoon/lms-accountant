// src/components/NotificationDropdown.jsx
import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  Bell,
  CheckCircle,
  AlertCircle,
  Info,
  Users,
  X,
  Check,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@maincomponents/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator
} from '@maincomponents/components/ui/dropdown-menu';
import { Badge } from '@maincomponents/components/ui/badge';
import { ScrollArea } from '@maincomponents/components/ui/scroll-area';
import NotificationDetailModal from '@maincomponents/modal/NotificationDetailModal';

import {
  fetchNotifications,
  fetchNotificationStats,
  fetchNotificationById
} from '@redux/actions/notification';

import {
  selectNotifications,
  selectNotificationStats,
  selectNotificationLoading,
  selectSelectedNotification
} from '@redux/slice/notificationSlice';

// ─────────────────────────────────────────────────────────────
// Per-notification action menu
// ─────────────────────────────────────────────────────────────
const NotificationItemMenu = ({
  notification,
  isRTL,
  onMarkRead,
  onDismiss,
  t
}) => {
  const [open, setOpen] = useState(false);

  // Stop the click from bubbling up to the notification row
  const stopPropagation = (e) => e.stopPropagation();

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild onClick={stopPropagation}>
        <button
          className={`
            flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center
            text-gray-400 hover:text-gray-600 dark:hover:text-gray-300
            hover:bg-gray-200 dark:hover:bg-gray-700
            transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100
          `}
          aria-label="Notification options"
        >
          <MoreHorizontal className="h-3.5 w-3.5" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={isRTL ? 'start' : 'end'}
        side="bottom"
        className="w-44 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg"
        style={{ direction: isRTL ? 'rtl' : 'ltr' }}
        onClick={stopPropagation}
      >
        {/* Mark as read — only show if unread */}
        {!notification.isRead && (
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation();
              onMarkRead(notification);
              setOpen(false);
            }}
            className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer
              hover:bg-blue-50 dark:hover:bg-blue-900/30
              text-gray-700 dark:text-gray-300
              hover:text-blue-600 dark:hover:text-blue-400
              transition-colors"
          >
            <Check className="h-4 w-4 flex-shrink-0" />
            {isRTL ? 'تعليم كمقروء' : 'Mark as read'}
          </DropdownMenuItem>
        )}

        {!notification.isRead && (
          <DropdownMenuSeparator className="bg-gray-100 dark:bg-gray-800" />
        )}

        {/* Dismiss / close */}
        <DropdownMenuItem
          onClick={(e) => {
            e.stopPropagation();
            onDismiss(notification);
            setOpen(false);
          }}
          className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer
            hover:bg-red-50 dark:hover:bg-red-900/30
            text-red-600 dark:text-red-400
            hover:text-red-700 dark:hover:text-red-300
            transition-colors"
        >
          <X className="h-4 w-4 flex-shrink-0" />
          {isRTL ? 'إغلاق' : 'Dismiss'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// ─────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────
export function NotificationDropdown({ notificationsEnabled = true, isRTL = false }) {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const notifications      = useSelector(selectNotifications);
  const stats              = useSelector(selectNotificationStats);
  const loading            = useSelector(selectNotificationLoading);
  const selectedNotification = useSelector(selectSelectedNotification);

  const [isModalOpen, setIsModalOpen]       = useState(false);
  // Local dismissed IDs (hidden from list without refetch)
  const [dismissedIds, setDismissedIds]     = useState([]);
  // Local read IDs (optimistic UI)
  const [localReadIds, setLocalReadIds]     = useState([]);

  // ── Fetch ──────────────────────────────────────────────────
  useEffect(() => {
    if (!notificationsEnabled) return;
    dispatch(fetchNotifications({ limit: 10 }));
    dispatch(fetchNotificationStats());

    const interval = setInterval(() => {
      dispatch(fetchNotifications({ limit: 10 }));
      dispatch(fetchNotificationStats());
    }, 30000);

    return () => clearInterval(interval);
  }, [dispatch, notificationsEnabled]);

  // ── Helpers ────────────────────────────────────────────────
  const getBilingualText = (textObj) => {
    if (!textObj) return '';
    if (typeof textObj === 'string') return textObj;
    return i18n.language === 'ar'
      ? textObj.ar || textObj.en || ''
      : textObj.en || textObj.ar || '';
  };

  const mapNotificationType = (type) => {
    const map = {
      announcement: 'info',
      event:        'info',
      assignment:   'warning',
      quiz:         'warning',
      grade:        'success',
      fee:          'info',
      attendance:   'info',
      other:        'info'
    };
    return map[type] || 'info';
  };

  const formatTime = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString(
      i18n.language === 'ar' ? 'ar-SA' : 'en-US',
      { month: 'short', day: 'numeric' }
    );
  };

  const getIcon = (type) => {
    switch (mapNotificationType(type)) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'info':    return <Info        className="h-4 w-4 text-blue-500"   />;
      default:        return <Info        className="h-4 w-4 text-gray-500"   />;
    }
  };

  const getBorderColor = (type) => {
    const colorMap = {
      success: isRTL ? 'border-r-green-500'  : 'border-l-green-500',
      warning: isRTL ? 'border-r-yellow-500' : 'border-l-yellow-500',
      info:    isRTL ? 'border-r-blue-500'   : 'border-l-blue-500',
    };
    return colorMap[mapNotificationType(type)] || (isRTL ? 'border-r-gray-400' : 'border-l-gray-400');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'high':   return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'medium': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:       return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  // ── Actions ────────────────────────────────────────────────

  // Open detail modal
  const handleNotificationClick = useCallback(async (notification) => {
    await dispatch(fetchNotificationById(notification._id));
    setIsModalOpen(true);
  }, [dispatch]);

  // Mark as read (optimistic — wire to your real API when ready)
  const handleMarkRead = useCallback((notification) => {
    setLocalReadIds((prev) => [...prev, notification._id]);
    // TODO: dispatch(markNotificationAsRead(notification._id));
    // Re-fetch stats so unread count updates
    dispatch(fetchNotificationStats());
  }, [dispatch]);

  // Dismiss (hide from list locally)
  const handleDismiss = useCallback((notification) => {
    setDismissedIds((prev) => [...prev, notification._id]);
  }, []);

  // ── Derived data ───────────────────────────────────────────
  const visibleNotifications = (notifications || []).filter(
    (n) => !dismissedIds.includes(n._id)
  );

  // Merge local read state with server state
  const enriched = visibleNotifications.map((n) => ({
    ...n,
    isRead: n.isRead || localReadIds.includes(n._id)
  }));

  const unreadCount = Math.max(
    0,
    (stats?.unread || 0) - localReadIds.length - dismissedIds.length
  );

  if (!notificationsEnabled) return null;

  // ── Render ─────────────────────────────────────────────────
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors h-10 w-10"
          >
            <Bell
              className={`h-5 w-5 ${
                unreadCount > 0
                  ? 'text-gray-900 dark:text-white'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-gray-900 animate-in zoom-in duration-300 pointer-events-none">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align={isRTL ? 'start' : 'end'}
          className="w-96 p-0 border-gray-200 dark:border-gray-800 shadow-xl bg-white dark:bg-gray-900"
          style={{ direction: isRTL ? 'rtl' : 'ltr' }}
        >
          {/* ── Header ──────────────────────────────────── */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 dark:text-white">
                {t('common.notifications', 'Notifications')}
              </span>
              {unreadCount > 0 && (
                <Badge
                  variant="secondary"
                  className="bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-100"
                >
                  {unreadCount} {t('common.new', 'New')}
                </Badge>
              )}
            </div>

            {/* Mark all read shortcut */}
            {enriched.some((n) => !n.isRead) && (
              <button
                onClick={() => {
                  const unreadIds = enriched
                    .filter((n) => !n.isRead)
                    .map((n) => n._id);
                  setLocalReadIds((prev) => [...new Set([...prev, ...unreadIds])]);
                  dispatch(fetchNotificationStats());
                }}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                {isRTL ? 'تعليم الكل كمقروء' : 'Mark all read'}
              </button>
            )}
          </div>

          {/* ── List ────────────────────────────────────── */}
          <ScrollArea className="h-[400px]">
            {loading && enriched.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 gap-2 text-gray-500">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-600" />
                <span className="text-xs">{t('common.loading', 'Loading...')}</span>
              </div>
            ) : enriched.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {enriched.map((notification) => (
                  <div
                    key={notification._id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`
                      group relative p-4 cursor-pointer transition-all duration-200
                      ${notification.isRead
                        ? 'bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        : 'bg-blue-50/40 dark:bg-blue-900/10 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                      }
                      ${isRTL ? 'border-r-[3px]' : 'border-l-[3px]'}
                      ${getBorderColor(notification.type)}
                    `}
                  >
                    <div className={`flex gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {/* Type icon */}
                      <div className="flex-shrink-0 mt-0.5">
                        {getIcon(notification.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {/* Title + timestamp */}
                        <div className={`flex items-start justify-between gap-2 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <p
                            className={`text-sm font-medium leading-snug ${
                              notification.isRead
                                ? 'text-gray-600 dark:text-gray-400'
                                : 'text-gray-900 dark:text-white'
                            }`}
                          >
                            {getBilingualText(notification.title)}
                          </p>
                          <span className="text-[10px] text-gray-400 whitespace-nowrap flex-shrink-0">
                            {formatTime(notification.createdAt)}
                          </span>
                        </div>

                        {/* Message */}
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">
                          {getBilingualText(notification.message)}
                        </p>

                        {/* Bottom row: priority + sender + action menu */}
                        <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            {notification.priority && notification.priority !== 'medium' && (
                              <span
                                className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${getPriorityColor(notification.priority)}`}
                              >
                                {t(`notifications.priority.${notification.priority}`, notification.priority)}
                              </span>
                            )}
                            {notification.sentBy && (
                              <span className="text-[10px] text-gray-400 flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {notification.sentBy.name || notification.sentBy.email}
                              </span>
                            )}
                          </div>

                          {/* ⬇ Per-notification action menu */}
                          <NotificationItemMenu
                            notification={notification}
                            isRTL={isRTL}
                            onMarkRead={handleMarkRead}
                            onDismiss={handleDismiss}
                            t={t}
                          />
                        </div>
                      </div>

                      {/* Unread dot */}
                      {!notification.isRead && (
                        <div
                          className={`absolute ${isRTL ? 'left-2' : 'right-2'} top-4 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-white dark:ring-gray-900 flex-shrink-0`}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty state */
              <div className="flex flex-col items-center justify-center h-64 text-center p-6 text-gray-500 dark:text-gray-400">
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full mb-3">
                  <Bell className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                </div>
                <p className="font-medium text-gray-900 dark:text-white mb-1">
                  {t('notifications.noNotifications', 'No notifications')}
                </p>
                <p className="text-xs text-gray-500 max-w-[200px]">
                  {t(
                    'notifications.allCaughtUp',
                    "You're all caught up! Check back later for new updates."
                  )}
                </p>
              </div>
            )}
          </ScrollArea>

          {/* ── Footer ──────────────────────────────────── */}
          <div className="p-2 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50" />
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Detail modal */}
      <NotificationDetailModal
        notification={selectedNotification}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isRTL={isRTL}
      />
    </>
  );
}