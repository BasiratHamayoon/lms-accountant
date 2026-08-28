// src/maincomponents/settings/ProfileTab.jsx
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { useAppTranslation } from '../../hooks/use-translation';
import { ANIMATION_CONFIG } from '../../data/Constants';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Save, X, User, Mail, Phone, Calendar, BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import { getProfile, updateUserProfile } from '@redux/slice/settingSlice';

export default function ProfileTab() {
  const { t, isRTL, currentLanguage } = useAppTranslation();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const { profile, loadingProfile, updatingProfile } = useSelector(
    state => state.setting
  );

  const [isEditing, setIsEditing] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState('');

  
  const profileFields = {
    firstName: {
      label: currentLanguage === 'ar' 
        ? 'settingsPage.profile.fields.firstNameAr' 
        : 'settingsPage.profile.fields.firstName',
      placeholder: currentLanguage === 'ar'
        ? 'settingsPage.profile.fields.firstNameArPlaceholder'
        : 'settingsPage.profile.fields.firstNamePlaceholder',
      icon: User,
      type: 'text',
      editable: true
    },
    lastName: {
      label: currentLanguage === 'ar' 
        ? 'settingsPage.profile.fields.lastNameAr' 
        : 'settingsPage.profile.fields.lastName',
      placeholder: currentLanguage === 'ar'
        ? 'settingsPage.profile.fields.lastNameArPlaceholder'
        : 'settingsPage.profile.fields.lastNamePlaceholder',
      icon: User,
      type: 'text',
      editable: true
    },
    email: {
      label: 'settingsPage.profile.fields.email',
      placeholder: 'settingsPage.profile.fields.emailPlaceholder',
      icon: Mail,
      type: 'email',
      editable: false
    },
    phoneNumber: {
      label: 'settingsPage.profile.fields.phoneNumber',
      placeholder: 'settingsPage.profile.fields.phoneNumberPlaceholder',
      icon: Phone,
      type: 'tel',
      editable: false
    }
  };

  
  const infoFields = {
    studentId: {
      label: 'settingsPage.profile.fields.studentId',
      icon: User
    },
    role: {
      label: 'settingsPage.profile.fields.role',
      icon: BookOpen
    },
    joiningDate: {
      label: 'settingsPage.profile.fields.joiningDate',
      icon: Calendar
    }
  };

  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    firstNameEn: '',
    lastNameEn: '',
    firstNameAr: '',
    lastNameAr: '',
    email: '',
    phoneNumber: '',
    studentId: '',
    role: '',
    joiningDate: ''
  });

  
  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  
  useEffect(() => {
    if (!profile) return;

    const firstNameEn = profile.name?.en?.firstName || '';
    const lastNameEn = profile.name?.en?.lastName || '';
    const firstNameAr = profile.name?.ar?.firstName || '';
    const lastNameAr = profile.name?.ar?.lastName || '';

    const formattedDate = profile.joiningDate 
      ? new Date(profile.joiningDate).toLocaleDateString(
          currentLanguage === 'ar' ? 'ar-SA' : 'en-US',
          { year: 'numeric', month: 'long', day: 'numeric' }
        )
      : '';

    
    const displayFirstName = currentLanguage === 'ar' 
      ? (firstNameAr || firstNameEn) 
      : (firstNameEn || firstNameAr);
    
    const displayLastName = currentLanguage === 'ar' 
      ? (lastNameAr || lastNameEn) 
      : (lastNameEn || lastNameAr);

    setProfileData({
      firstName: displayFirstName,
      lastName: displayLastName,
      firstNameEn,
      lastNameEn,
      firstNameAr,
      lastNameAr,
      email: profile.email || '',
      phoneNumber: profile.phoneNumber || '',
      studentId: profile.id || '',
      role: profile.role || '',
      joiningDate: formattedDate
    });
  }, [profile, currentLanguage]);

  const handleFileChange = event => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error(t('settingsPage.profile.errors.fileTooLarge'));
      return;
    }

    const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      toast.error(t('settingsPage.profile.errors.invalidFileType'));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarUrl(reader.result);
      toast.success(t('settingsPage.profile.photoUpdated'));
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl('');
    toast.success(t('settingsPage.profile.photoRemoved'));
  };

  const handleChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    if (!profile) return;

    try {
      const firstName = (profileData.firstName || '').trim();
      const lastName = (profileData.lastName || '').trim();

      if (!firstName) {
        toast.error(t('settingsPage.profile.errors.firstNameRequired'));
        return;
      }

      
      let body;
      
      if (currentLanguage === 'ar') {
        
        body = {
          en: {
            firstName: profile.name?.en?.firstName || '',
            lastName: profile.name?.en?.lastName || ''
          },
          ar: {
            firstName: firstName,
            lastName: lastName
          }
        };
      } else {
        
        body = {
          en: {
            firstName: firstName,
            lastName: lastName
          },
          ar: {
            firstName: profile.name?.ar?.firstName || '',
            lastName: profile.name?.ar?.lastName || ''
          }
        };
      }

      console.log('🔄 Updating profile with:', JSON.stringify(body, null, 2));

      await dispatch(updateUserProfile(body)).unwrap();
      toast.success(t('settingsPage.profile.updateSuccess'));
      setIsEditing(false);
    } catch (err) {
      console.error('❌ Profile update error:', err);
      toast.error(typeof err === 'string' ? err : t('settingsPage.profile.updateError'));
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    
    if (!profile) return;

    const firstNameEn = profile.name?.en?.firstName || '';
    const lastNameEn = profile.name?.en?.lastName || '';
    const firstNameAr = profile.name?.ar?.firstName || '';
    const lastNameAr = profile.name?.ar?.lastName || '';

    const displayFirstName = currentLanguage === 'ar' 
      ? (firstNameAr || firstNameEn) 
      : (firstNameEn || firstNameAr);
    
    const displayLastName = currentLanguage === 'ar' 
      ? (lastNameAr || lastNameEn) 
      : (lastNameEn || lastNameAr);

    setProfileData(prev => ({
      ...prev,
      firstName: displayFirstName,
      lastName: displayLastName,
      email: profile.email || '',
      phoneNumber: profile.phoneNumber || ''
    }));
  };

  const effectiveLoading = updatingProfile || loadingProfile;

  
  const displayName = currentLanguage === 'ar'
    ? `${profileData.firstNameAr || profileData.firstNameEn} ${profileData.lastNameAr || profileData.lastNameEn}`.trim()
    : `${profileData.firstNameEn || profileData.firstNameAr} ${profileData.lastNameEn || profileData.lastNameAr}`.trim();

  const getInitials = (name) => {
    if (!name) return 'ST';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loadingProfile && !profile) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: ANIMATION_CONFIG?.duration?.normal || 0.3 }}
      className="space-y-6"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/80 backdrop-blur-sm">
        <CardHeader className={isRTL ? 'text-right' : ''}>
          <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
            {t('settingsPage.profile.title')}
          </CardTitle>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            {t('settingsPage.profile.description')}
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Avatar Section */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative group">
              <Avatar className="h-32 w-32 border-4 border-white dark:border-gray-800 shadow-xl transition-all duration-300 group-hover:scale-105">
                <AvatarImage src={avatarUrl} alt={displayName} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-3xl font-bold">
                  {getInitials(displayName)}
                </AvatarFallback>
              </Avatar>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>

            <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {displayName || t('settingsPage.profile.defaultName')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-1">
                {profileData.email}
              </p>
              <div className={`flex items-center gap-2 text-gray-500 dark:text-gray-400 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium capitalize">
                  {profileData.role}
                </span>
                <span className="text-sm">
                  ID: {profileData.studentId}
                </span>
              </div>
            </div>
          </div>

          {/* Editable Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(profileFields).map(([field, config]) => {
              const IconComponent = config.icon;
              const isFieldEditable = config.editable && isEditing;
              const isDisabled = !isFieldEditable;
              
              return (
                <div key={field} className="space-y-2">
                  <Label
                    htmlFor={field}
                    className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${
                      isRTL ? 'text-right block' : ''
                    }`}
                  >
                    {t(config.label)}
                    {!config.editable && field === 'email' && (
                      <span className={`text-xs text-gray-400 ${isRTL ? 'mr-2' : 'ml-2'}`}>
                        ({t('settingsPage.profile.changeInSecurity')})
                      </span>
                    )}
                  </Label>
                  <div className="relative group">
                    {IconComponent && (
                      <IconComponent
                        className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 transition-colors group-focus-within:text-blue-500 ${
                          isRTL ? 'right-3' : 'left-3'
                        }`}
                      />
                    )}
                    <Input
                      id={field}
                      type={config.type}
                      value={profileData[field] || ''}
                      onChange={e => handleChange(field, e.target.value)}
                      placeholder={t(config.placeholder)}
                      className={`${isRTL ? 'pr-10 text-right' : 'pl-10'} border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        isDisabled ? 'opacity-75 cursor-not-allowed bg-gray-50 dark:bg-gray-900' : ''
                      }`}
                      disabled={isDisabled}
                      dir={currentLanguage === 'ar' && (field === 'firstName' || field === 'lastName') ? 'rtl' : 'ltr'}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Read-only Info Section */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
            <h4 className={`text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 ${
              isRTL ? 'text-right' : ''
            }`}>
              {t('settingsPage.profile.accountInfo')}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.entries(infoFields).map(([field, config]) => {
                const IconComponent = config.icon;
                return (
                  <div 
                    key={field} 
                    className={`flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg ${
                      isRTL ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                      <IconComponent className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className={isRTL ? 'text-right' : ''}>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {t(config.label)}
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                        {profileData[field] || '-'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>

        <CardFooter
          className={`flex gap-3 pt-6 border-t border-gray-100 dark:border-gray-700 ${
            isRTL ? 'justify-start flex-row-reverse' : 'justify-end'
          }`}
        >
          {isEditing ? (
            <>
              <Button
                variant="outline"
                onClick={handleCancel}
                className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                disabled={effectiveLoading}
              >
                <X className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {t('common.cancel')}
              </Button>
              <Button
                onClick={handleSave}
                disabled={effectiveLoading}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
              >
                {effectiveLoading ? (
                  <span className={`animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`}>⟳</span>
                ) : (
                  <Save className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                )}
                {t('common.save')}
              </Button>
            </>
          ) : (
            <Button
              onClick={() => setIsEditing(true)}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
              disabled={loadingProfile}
            >
              {t('common.edit')}
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}