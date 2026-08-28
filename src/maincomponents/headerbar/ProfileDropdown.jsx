import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { Settings, LogOut, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { useAppTranslation } from '../../hooks/use-translation';
import { toast } from 'sonner';
import { ConfirmationModal } from '@maincomponents/modal/ConfirmationModal';
import { getProfile } from '@redux/slice/settingSlice';
import { forceLogout } from '@redux/slice/authSlice';

export function ProfileDropdown() {
  const { t, isRTL, currentLanguage } = useAppTranslation();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { profile, loadingProfile } = useSelector(state => state.setting);

  useEffect(() => {
    if (!profile) {
      dispatch(getProfile());
    }
  }, [dispatch, profile]);

  const getName = () => {
    if (!profile?.name) return 'HR User';

    if (typeof profile.name === 'string') return profile.name;

    const nameObj = profile.name[currentLanguage] || profile.name.en || profile.name.ar;

    if (nameObj && typeof nameObj === 'object') {
      return `${nameObj.firstName || ''} ${nameObj.lastName || ''}`.trim() || 'HR User';
    }

    return 'HR User';
  };

  const getInitials = () => {
    const name = getName();
    if (!name) return 'HR';
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  const userName = getName();
  const userEmail = profile?.email || 'hr@company.com';
  const userRole = profile?.role ? t(`staff.roles.${profile.role}`) : 'HR Administrator';
  const avatarUrl = profile?.avatarUrl || '';

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setIsLoggingOut(true);

    dispatch(forceLogout());

    sessionStorage.clear();

    toast.success(t('login.loggedOut'), {
      description: t('login.logoutSuccess'),
    });

    setTimeout(() => {
      setIsLoggingOut(false);
      setShowLogoutConfirm(false);
      navigate('/signin', { replace: true });
    }, 500);
  };

  const handleSettingsClick = () => {
    navigate('/settings');
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className={`relative h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
              isRTL ? 'ml-2' : 'mr-2'
            }`}
            aria-label={t('settings')}
          >
            <Avatar className="h-8 w-8 ring-2 ring-gray-200 dark:ring-gray-700">
              <AvatarImage src={avatarUrl} alt={userName} />
              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-xs">
                {getInitials()}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className={`w-56 ${isRTL ? 'text-right' : 'text-left'} dark:bg-gray-800 dark:border-gray-700`}
          align={isRTL ? "start" : "end"}
          sideOffset={5}
        >
          <DropdownMenuLabel className="font-normal p-3 dark:bg-gray-800">
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Avatar className="h-10 w-10">
                <AvatarImage src={avatarUrl} alt={userName} />
                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              <div className={`flex flex-col ${isRTL ? 'items-end' : ''}`}>
                <p className="text-sm font-semibold leading-none text-gray-900 dark:text-white truncate max-w-[140px]">
                  {userName}
                </p>
                <p className="text-xs leading-none text-gray-500 dark:text-gray-400 mt-1 truncate max-w-[140px]">
                  {userEmail}
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 capitalize">
                  {userRole}
                </p>
              </div>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator className="dark:bg-gray-700" />

          <DropdownMenuGroup>
            <DropdownMenuItem
              onClick={handleSettingsClick}
              className="cursor-pointer dark:hover:bg-gray-700"
            >
              <div className={`flex items-center w-full ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Settings className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'} text-gray-500 dark:text-gray-400`} />
                <span className="text-gray-700 dark:text-gray-300">{t('settings')}</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator className="dark:bg-gray-700" />

          <DropdownMenuItem
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="text-red-600 dark:text-red-400 focus:text-red-700 dark:focus:text-red-300 focus:bg-red-50 dark:focus:bg-red-900/20 cursor-pointer"
          >
            <div className={`flex items-center w-full ${isRTL ? 'flex-row-reverse' : ''}`}>
              {isLoggingOut ? (
                <Loader2 className={`h-4 w-4 animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`} />
              ) : (
                <LogOut className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              )}
              <span>
                {isLoggingOut ? t('common.loading') : t('common.logout')}
              </span>
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmationModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={confirmLogout}
        titleKey="login.confirmLogout"
        descriptionKey="login.logoutConfirmation"
        confirmTextKey="common.logout"
        cancelTextKey="common.cancel"
        isProcessing={isLoggingOut}
        variant="danger"
      />
    </>
  );
}