// src/maincomponents/settings/SecurityTab.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { useAppTranslation } from '../../hooks/use-translation';
import { ANIMATION_CONFIG } from '../../data/Constants';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Lock, CheckCircle, AlertCircle, Mail, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { changeUserEmail, changeUserPassword } from '@redux/slice/settingSlice';

export default function SecurityTab() {
  const { t, isRTL } = useAppTranslation();
  const dispatch = useDispatch();

  const { changingPassword, changingEmail } = useSelector(state => state.setting);

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Email form state
  const [emailForm, setEmailForm] = useState({
    newEmail: '',
    password: ''
  });

  // Password visibility state
  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
    emailPassword: false
  });

  const [activeSection, setActiveSection] = useState('password');

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
  };

  const handleEmailChange = (field, value) => {
    setEmailForm(prev => ({ ...prev, [field]: value }));
  };

  const getPasswordStrength = password => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const handlePasswordSubmit = async e => {
    e.preventDefault();

    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      toast.error(t('settingsPage.security.errors.fillAllFields'));
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error(t('settingsPage.security.errors.passwordsMismatch'));
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      toast.error(t('settingsPage.security.errors.passwordTooShort'));
      return;
    }

    try {
      await dispatch(
        changeUserPassword({
          oldPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      ).unwrap();

      toast.success(t('settingsPage.security.passwordUpdated'));
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      // Reset visibility
      setShowPasswords(prev => ({
        ...prev,
        currentPassword: false,
        newPassword: false,
        confirmPassword: false
      }));
    } catch (err) {
      toast.error(typeof err === 'string' ? err : t('settingsPage.security.errors.updateFailed'));
    }
  };

  const handleEmailSubmit = async e => {
    e.preventDefault();

    if (!emailForm.newEmail || !emailForm.password) {
      toast.error(t('settingsPage.security.errors.fillAllFields'));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailForm.newEmail)) {
      toast.error(t('settingsPage.security.errors.invalidEmail'));
      return;
    }

    try {
      await dispatch(
        changeUserEmail({
          newEmail: emailForm.newEmail,
          password: emailForm.password
        })
      ).unwrap();

      toast.success(t('settingsPage.security.emailUpdated'));
      setEmailForm({
        newEmail: '',
        password: ''
      });
      // Reset visibility
      setShowPasswords(prev => ({
        ...prev,
        emailPassword: false
      }));
    } catch (err) {
      toast.error(typeof err === 'string' ? err : t('settingsPage.security.errors.emailUpdateFailed'));
    }
  };

  const passwordStrength = getPasswordStrength(passwordForm.newPassword);
  const passwordsMatch =
    passwordForm.newPassword === passwordForm.confirmPassword &&
    passwordForm.confirmPassword.length > 0;

  // Reusable Password Input Component
  const PasswordInput = ({ 
    id, 
    value, 
    onChange, 
    placeholder, 
    showPassword, 
    onToggleVisibility,
    autoComplete = "current-password"
  }) => (
    <div className="relative group">
      <Lock
        className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500 transition-colors group-focus-within:text-green-500 dark:group-focus-within:text-green-400 ${
          isRTL ? 'right-3' : 'left-3'
        }`}
      />
      <Input
        id={id}
        type={showPassword ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${isRTL ? 'pr-10 pl-10 text-right' : 'pl-10 pr-10'} border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400 focus:border-green-500 dark:focus:border-green-400`}
        autoComplete={autoComplete}
      />
      <button
        type="button"
        onClick={onToggleVisibility}
        className={`absolute top-1/2 transform -translate-y-1/2 h-8 w-8 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus:outline-none ${
          isRTL ? 'left-1' : 'right-1'
        }`}
        tabIndex={-1}
        aria-label={showPassword ? t('settingsPage.security.hidePassword') : t('settingsPage.security.showPassword')}
      >
        {showPassword ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </button>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: ANIMATION_CONFIG?.duration?.normal || 0.3 }}
      className="space-y-6"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Section Toggle */}
      <div className={`flex gap-2 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg w-fit ${isRTL ? 'flex-row-reverse' : ''}`}>
        <Button
          variant={activeSection === 'password' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSection('password')}
          className={`${activeSection === 'password' 
            ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm hover:bg-white dark:hover:bg-gray-600' 
            : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-600'
          }`}
        >
          <Lock className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          {t('settingsPage.security.changePassword')}
        </Button>
        <Button
          variant={activeSection === 'email' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSection('email')}
          className={`${activeSection === 'email' 
            ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm hover:bg-white dark:hover:bg-gray-600' 
            : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-600'
          }`}
        >
          <Mail className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          {t('settingsPage.security.changeEmail')}
        </Button>
      </div>

      {/* Password Change Section */}
      {activeSection === 'password' && (
        <Card className="border-0 shadow-lg bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/80 backdrop-blur-sm">
          <form onSubmit={handlePasswordSubmit}>
            <CardHeader className={isRTL ? 'text-right' : ''}>
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                {t('settingsPage.security.passwordTitle')}
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {t('settingsPage.security.passwordDescription')}
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Current Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="currentPassword"
                  className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${isRTL ? 'text-right block' : ''}`}
                >
                  {t('settingsPage.security.fields.currentPassword')}
                </Label>
                <PasswordInput
                  id="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={e => handlePasswordChange('currentPassword', e.target.value)}
                  placeholder={t('settingsPage.security.fields.currentPasswordPlaceholder')}
                  showPassword={showPasswords.currentPassword}
                  onToggleVisibility={() => togglePasswordVisibility('currentPassword')}
                  autoComplete="current-password"
                />
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="newPassword"
                  className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${isRTL ? 'text-right block' : ''}`}
                >
                  {t('settingsPage.security.fields.newPassword')}
                </Label>
                <PasswordInput
                  id="newPassword"
                  value={passwordForm.newPassword}
                  onChange={e => handlePasswordChange('newPassword', e.target.value)}
                  placeholder={t('settingsPage.security.fields.newPasswordPlaceholder')}
                  showPassword={showPasswords.newPassword}
                  onToggleVisibility={() => togglePasswordVisibility('newPassword')}
                  autoComplete="new-password"
                />

                {passwordForm.newPassword && (
                  <div className="space-y-2 mt-3">
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {t('settingsPage.security.passwordStrength')}
                      </span>
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {passwordStrength}/5
                      </span>
                    </div>
                    <div className={`flex gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                            i < passwordStrength
                              ? passwordStrength <= 2
                                ? 'bg-gradient-to-r from-red-400 to-red-500 dark:from-red-500 dark:to-red-600'
                                : passwordStrength <= 3
                                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 dark:from-yellow-500 dark:to-yellow-600'
                                : 'bg-gradient-to-r from-green-400 to-green-500 dark:from-green-500 dark:to-green-600'
                              : 'bg-gray-200 dark:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <p className={`text-xs ${isRTL ? 'text-right' : ''} ${
                      passwordStrength <= 2 
                        ? 'text-red-500 dark:text-red-400' 
                        : passwordStrength <= 3 
                        ? 'text-yellow-500 dark:text-yellow-400' 
                        : 'text-green-500 dark:text-green-400'
                    }`}>
                      {passwordStrength <= 2 
                        ? t('settingsPage.security.strengthWeak')
                        : passwordStrength <= 3
                        ? t('settingsPage.security.strengthMedium')
                        : t('settingsPage.security.strengthStrong')
                      }
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${isRTL ? 'text-right block' : ''}`}
                >
                  {t('settingsPage.security.fields.confirmPassword')}
                </Label>
                <PasswordInput
                  id="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={e => handlePasswordChange('confirmPassword', e.target.value)}
                  placeholder={t('settingsPage.security.fields.confirmPasswordPlaceholder')}
                  showPassword={showPasswords.confirmPassword}
                  onToggleVisibility={() => togglePasswordVisibility('confirmPassword')}
                  autoComplete="new-password"
                />

                {passwordForm.confirmPassword && (
                  <div className={`flex items-center gap-2 mt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    {passwordsMatch ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-400" />
                        <span className="text-xs text-green-600 dark:text-green-400">
                          {t('settingsPage.security.passwordsMatch')}
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-red-500 dark:text-red-400" />
                        <span className="text-xs text-red-600 dark:text-red-400">
                          {t('settingsPage.security.passwordsDontMatch')}
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </CardContent>

            <CardFooter className={`pt-6 border-t border-gray-100 dark:border-gray-700 ${isRTL ? 'justify-start' : 'justify-end'}`}>
              <Button
                type="submit"
                disabled={changingPassword || !passwordsMatch || passwordStrength < 3}
                className="w-full md:w-auto bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-xl hover:scale-105"
              >
                {changingPassword ? (
                  <>
                    <span className={`animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`}>⟳</span>
                    {t('common.loading')}
                  </>
                ) : (
                  <>
                    <Lock className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                    {t('settingsPage.security.changePassword')}
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* Email Change Section */}
      {activeSection === 'email' && (
        <Card className="border-0 shadow-lg bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/80 backdrop-blur-sm">
          <form onSubmit={handleEmailSubmit}>
            <CardHeader className={isRTL ? 'text-right' : ''}>
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                {t('settingsPage.security.emailTitle')}
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {t('settingsPage.security.emailDescription')}
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* New Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="newEmail"
                  className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${isRTL ? 'text-right block' : ''}`}
                >
                  {t('settingsPage.security.fields.newEmail')}
                </Label>
                <div className="relative group">
                  <Mail
                    className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500 transition-colors group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 ${
                      isRTL ? 'right-3' : 'left-3'
                    }`}
                  />
                  <Input
                    id="newEmail"
                    type="email"
                    value={emailForm.newEmail}
                    onChange={e => handleEmailChange('newEmail', e.target.value)}
                    placeholder={t('settingsPage.security.fields.newEmailPlaceholder')}
                    className={`${isRTL ? 'pr-10 text-right' : 'pl-10'} border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400`}
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Current Password for verification */}
              <div className="space-y-2">
                <Label
                  htmlFor="emailPassword"
                  className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${isRTL ? 'text-right block' : ''}`}
                >
                  {t('settingsPage.security.fields.currentPassword')}
                </Label>
                <div className="relative group">
                  <Lock
                    className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500 transition-colors group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 ${
                      isRTL ? 'right-3' : 'left-3'
                    }`}
                  />
                  <Input
                    id="emailPassword"
                    type={showPasswords.emailPassword ? 'text' : 'password'}
                    value={emailForm.password}
                    onChange={e => handleEmailChange('password', e.target.value)}
                    placeholder={t('settingsPage.security.fields.passwordForEmailPlaceholder')}
                    className={`${isRTL ? 'pr-10 pl-10 text-right' : 'pl-10 pr-10'} border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400`}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('emailPassword')}
                    className={`absolute top-1/2 transform -translate-y-1/2 h-8 w-8 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus:outline-none ${
                      isRTL ? 'left-1' : 'right-1'
                    }`}
                    tabIndex={-1}
                    aria-label={showPasswords.emailPassword ? t('settingsPage.security.hidePassword') : t('settingsPage.security.showPassword')}
                  >
                    {showPasswords.emailPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <p className={`text-xs text-gray-500 dark:text-gray-400 ${isRTL ? 'text-right' : ''}`}>
                  {t('settingsPage.security.passwordRequiredForEmail')}
                </p>
              </div>
            </CardContent>

            <CardFooter className={`pt-6 border-t border-gray-100 dark:border-gray-700 ${isRTL ? 'justify-start' : 'justify-end'}`}>
              <Button
                type="submit"
                disabled={changingEmail || !emailForm.newEmail || !emailForm.password}
                className="w-full md:w-auto bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-xl hover:scale-105"
              >
                {changingEmail ? (
                  <>
                    <span className={`animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`}>⟳</span>
                    {t('common.loading')}
                  </>
                ) : (
                  <>
                    <Mail className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                    {t('settingsPage.security.changeEmail')}
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}
    </motion.div>
  );
}