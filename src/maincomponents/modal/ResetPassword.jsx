import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@maincomponents/components/ui/button';
import { Card, CardContent } from '@maincomponents/components/ui/card';
import { Lock, CheckCircle, Key, User, Mail } from 'lucide-react';
import { useAppTranslation } from '../../hooks/use-translation';
import { resetPass } from '@redux/slice/authSlice';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';

const ResetPassword = () => {
  const { t } = useAppTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); 
  
  const { loading, error } = useSelector(state => state.auth);

  
  const { email: initialEmail, id: initialId } = location.state || {};
  useEffect(() => {
    if (!initialEmail || !initialId) {
      toast.error("Please use Forgot Password option first");
      navigate('/signin');
    }
  }, [initialEmail, initialId, navigate]);

  const [formData, setFormData] = useState({
    id: initialId || '',
    email: initialEmail || '',
    otp: '',
    password: '',
    confirmPassword: ''
  });

  const [validationError, setValidationError] = useState('');
  const [success, setSuccess] = useState(false);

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
        otp: formData.otp,
        password: formData.password
      };

      await dispatch(resetPass(payload)).unwrap();
      setSuccess(true);
      toast.success("Password reset successfully");
    } catch (err) {
      
      console.error(err);
    }
  };

  if (!initialEmail || !initialId) return null; 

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
                    Enter the OTP sent to <strong>{formData.email}</strong>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Read Only User ID */}
                  <div>
                    <label className="block text-sm font-medium mb-1">User ID</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="id"
                        value={formData.id}
                        readOnly 
                        className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {/* Read Only Email */}
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="email"
                        value={formData.email}
                        readOnly 
                        className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {/* OTP Input */}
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
                        maxLength={6}
                      />
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block text-sm font-medium mb-1">New Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg"
                        placeholder="New Password"
                        required
                      />
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium mb-1">Confirm Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg"
                        placeholder="Confirm Password"
                        required
                      />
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