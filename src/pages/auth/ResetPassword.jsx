import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@maincomponents/components/ui/button';
import { Card, CardContent } from '@maincomponents/components/ui/card';
import { Lock, CheckCircle, Key, User, Mail, Eye, EyeOff } from 'lucide-react'; 
import { useAppTranslation } from '@hooks/use-translation';
import { resetPass } from '@redux/slice/authSlice';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

const ResetPassword = () => {
  const { t } = useAppTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  
  const [searchParams] = useSearchParams();
  const urlToken = searchParams.get('token');
  const urlId = searchParams.get('id');
  const urlEmail = searchParams.get('email');

  
  const initialId = urlId || location.state?.id;
  const initialEmail = urlEmail || location.state?.email;
  const initialOtp = urlToken || '';

  const { loading, error } = useSelector(state => state.auth);
  const [success, setSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!initialId || !initialEmail) {
      toast.error("Invalid Request. Please use 'Forgot Password' again.");
      navigate('/signin');
    }
  }, [initialId, initialEmail, navigate]);

  const [formData, setFormData] = useState({
    id: initialId || '',
    email: initialEmail || '',
    otp: initialOtp, 
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (formData.password !== formData.confirmPassword) {
      setValidationError(t('resetPassword.passwordMismatch') || "Passwords do not match");
      return;
    }

    try {
      
      const payload = {
        id: formData.id,
        email: formData.email,
        token: formData.otp, 
        password: formData.password,
        confirmPassword: formData.confirmPassword
      };

      await dispatch(resetPass(payload)).unwrap();
      setSuccess(true);
      toast.success("Password reset successfully");
    } catch (err) {
      console.error(err);
      
    }
  };

  if (!initialId || !initialEmail) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card className="bg-white dark:bg-gray-800 shadow-lg">
          <CardContent className="p-8">
            {success ? (
              <div className="text-center">
                <CheckCircle size={40} className="mx-auto text-green-600 mb-4" />
                <h2 className="text-2xl font-bold mb-4">Reset Successful</h2>
                <Button onClick={() => navigate('/signin')} className="w-full">
                  {t('login.signIn')}
                </Button>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    {t('resetPassword.title') || "Reset Password"}
                  </h2>
                  <p className="text-gray-500 text-sm mt-2">
                    {urlToken 
                      ? "Create a new password for your account." 
                      : `Enter the OTP sent to ${formData.email}`
                    }
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* OTP Field (Only if manual) */}
                  {!urlToken && (
                    <div>
                      <label className="block text-sm font-medium mb-1">OTP Code</label>
                      <div className="relative">
                        <Key size={16} className="absolute left-3 top-3 text-gray-400" />
                        <input
                          name="otp"
                          value={formData.otp}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2 border rounded-lg tracking-widest"
                          placeholder="Enter 6-digit OTP"
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* New Password */}
                  <div>
                    <label className="block text-sm font-medium mb-1">New Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="password"
                        type={showPassword ? "text" : "password"} 
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-10 pr-10 py-2 border rounded-lg"
                        placeholder="New Password"
                        required
                      />
                      {/* Eye Icon Button */}
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium mb-1">Confirm Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"} 
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full pl-10 pr-10 py-2 border rounded-lg"
                        placeholder="Confirm Password"
                        required
                      />
                      {/* Eye Icon Button */}
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {validationError && (
                    <div className="text-red-500 text-sm text-center">{validationError}</div>
                  )}
                  {error && (
                    <div className="text-red-500 text-sm text-center">{typeof error === 'string' ? error : 'Reset failed'}</div>
                  )}

                  <Button type="submit" disabled={loading} className="w-full mt-4">
                    {loading ? 'Processing...' : 'Reset Password'}
                  </Button>
                </form>
              </>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default ResetPassword;