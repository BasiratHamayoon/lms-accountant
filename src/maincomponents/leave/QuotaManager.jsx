import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@maincomponents/components/ui/card';
import { 
  Calendar,
  AlertCircle,
  Pill,
  Coffee,
  CalendarDays,
  TrendingUp,
  Clock,
  CheckCircle,
  Info,
  Loader2,
  X
} from 'lucide-react';
// Import the new Skeleton
import LeaveQuotaSkeleton from '@maincomponents/skeletons/LeaveQuotaSkeleton';

const QuotaManager = ({ 
  data = null, 
  isLoading = false,
  isRTL = false,
  currentLanguage = 'en'
}) => {
  const { t } = useTranslation();

  const LEAVE_TYPES = {
    sick: {
      label: 'leave.types.sick',
      labelEn: 'Sick Leave',
      labelAr: 'إجازة مرضية',
      icon: Pill,
      color: 'text-red-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      progressColor: 'bg-red-500',
      gradientFrom: 'from-purple-500',
      gradientTo: 'to-purple-600'
    },
    casual: {
      label: 'leave.types.casual',
      labelEn: 'Casual Leave',
      labelAr: 'إجازة عادية',
      icon: Coffee,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800',
      progressColor: 'bg-blue-500',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-blue-600'
    },
    annual: {
      label: 'leave.types.annual',
      labelEn: 'Annual Leave',
      labelAr: 'إجازة سنوية',
      icon: CalendarDays,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800',
      progressColor: 'bg-green-500',
      gradientFrom: 'from-green-500',
      gradientTo: 'to-green-600'
    },
    unpaid: {
      label: 'leave.types.unpaid',
      labelEn: 'Unpaid Leave',
      labelAr: 'إجازة غير مدفوعة',
      icon: Calendar,
      color: 'text-gray-500',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20',
      borderColor: 'border-gray-200 dark:border-gray-800',
      progressColor: 'bg-gray-500',
      gradientFrom: 'from-gray-500',
      gradientTo: 'to-gray-600'
    }
  };

  const quotaData = useMemo(() => {
    if (!data) return null;
    if (Array.isArray(data)) {
      return data[0] || null;
    }
    if (data.quotas) {
      return data;
    }
    return null;
  }, [data]);

  const summary = useMemo(() => {
    if (!quotaData?.quotas) return null;

    let totalAvailable = 0;
    let totalUsed = 0;
    let totalPending = 0;
    let totalQuota = 0;

    Object.values(quotaData.quotas).forEach((quota) => {
      totalQuota += quota.total || 0;
      totalUsed += quota.used || 0;
      totalPending += quota.pending || 0;
      totalAvailable += quota.available || (quota.total - quota.used - quota.pending) || 0;
    });

    return {
      totalQuota,
      totalUsed,
      totalPending,
      totalAvailable,
      usagePercentage: totalQuota > 0 ? Math.round((totalUsed / totalQuota) * 100) : 0
    };
  }, [quotaData]);

  // Use Skeleton when loading
  if (isLoading) {
    return <LeaveQuotaSkeleton isRTL={isRTL} />;
  }

  if (!quotaData || !quotaData.quotas) {
    return (
      <Card className="border-0 shadow-lg">
        <CardContent className="py-12">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {isRTL ? 'لا توجد بيانات حصة الإجازات' : 'No Leave Quota Data'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {isRTL 
                ? 'لم يتم العثور على معلومات حصة الإجازات الخاصة بك'
                : 'Your leave quota information could not be found'}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Summary Card */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-teal-500 to-teal-600">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="p-3 bg-white/20 rounded-full">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h2 className="text-xl font-bold text-white">
                  {isRTL ? 'حصة الإجازات الخاصة بي' : 'My Leave Quota'}
                </h2>
                <p className="text-teal-100 text-sm">
                  {isRTL ? 'العام الأكاديمي' : 'Academic Year'}: {quotaData.academicYear || '2024-2025'}
                </p>
              </div>
            </div>
            
            {summary && (
              <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">{summary.totalAvailable}</p>
                  <p className="text-teal-100 text-xs">
                    {isRTL ? 'أيام متاحة' : 'Days Available'}
                  </p>
                </div>
                <div className="h-12 w-px bg-white/30"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">{summary.totalUsed}</p>
                  <p className="text-teal-100 text-xs">
                    {isRTL ? 'أيام مستخدمة' : 'Days Used'}
                  </p>
                </div>
                <div className="h-12 w-px bg-white/30"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-300">{summary.totalPending}</p>
                  <p className="text-teal-100 text-xs">
                    {isRTL ? 'أيام معلقة' : 'Days Pending'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Individual Quota Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(quotaData.quotas).map(([type, quota], index) => {
          const typeConfig = LEAVE_TYPES[type] || LEAVE_TYPES.unpaid;
          const IconComponent = typeConfig.icon;
          const available = quota.available ?? (quota.total - quota.used - quota.pending);
          const usedPercentage = quota.total > 0 ? Math.round((quota.used / quota.total) * 100) : 0;
          const pendingPercentage = quota.total > 0 ? Math.round((quota.pending / quota.total) * 100) : 0;
          const totalUsedPercentage = quota.total > 0 ? Math.round(((quota.used + quota.pending) / quota.total) * 100) : 0;

          return (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden`}>
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${typeConfig.gradientFrom} ${typeConfig.gradientTo} p-4`}>
                  <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="p-2 bg-white/20 rounded-lg">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <h3 className="font-bold text-white text-lg">
                          {isRTL ? typeConfig.labelAr : typeConfig.labelEn}
                        </h3>
                        <p className="text-white/80 text-xs">
                          {quota.total} {isRTL ? 'يوم إجمالي' : 'total days'}
                        </p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-white">{available}</p>
                      <p className="text-white/80 text-xs">
                        {isRTL ? 'متاح' : 'available'}
                      </p>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4 space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className={`flex justify-between text-xs text-gray-500 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>{isRTL ? 'الاستخدام' : 'Usage'}</span>
                      <span>{totalUsedPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div className="flex h-full">
                        {/* Used portion */}
                        <div 
                          className={`${typeConfig.progressColor} transition-all duration-500`}
                          style={{ width: `${usedPercentage}%` }}
                        ></div>
                        {/* Pending portion */}
                        <div 
                          className="bg-yellow-400 transition-all duration-500"
                          style={{ width: `${pendingPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                    {/* Legend */}
                    <div className={`flex items-center gap-4 text-xs ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-3 h-3 rounded-full ${typeConfig.progressColor}`}></div>
                        <span className="text-gray-600 dark:text-gray-400">
                          {isRTL ? 'مستخدم' : 'Used'}
                        </span>
                      </div>
                      <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <span className="text-gray-600 dark:text-gray-400">
                          {isRTL ? 'معلق' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    {/* Used */}
                    <div className={`p-3 rounded-lg bg-gray-50 dark:bg-gray-800 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className={`flex items-center gap-1 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <CheckCircle className="w-3 h-3 text-gray-500" />
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {isRTL ? 'مستخدم' : 'Used'}
                        </span>
                      </div>
                      <p className={`text-xl font-bold ${typeConfig.color}`}>
                        {quota.used}
                      </p>
                    </div>

                    {/* Pending */}
                    <div className={`p-3 rounded-lg bg-gray-50 dark:bg-gray-800 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className={`flex items-center gap-1 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Clock className="w-3 h-3 text-yellow-500" />
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {isRTL ? 'معلق' : 'Pending'}
                        </span>
                      </div>
                      <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400">
                        {quota.pending}
                      </p>
                    </div>

                    {/* Available */}
                    <div className={`p-3 rounded-lg bg-gray-50 dark:bg-gray-800 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className={`flex items-center gap-1 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <TrendingUp className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {isRTL ? 'متاح' : 'Left'}
                        </span>
                      </div>
                      <p className={`text-xl font-bold ${
                        available > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {available}
                      </p>
                    </div>
                  </div>

                  {/* Warning if low quota */}
                  {available <= 2 && available > 0 && (
                    <div className={`flex items-center gap-2 p-2 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>
                        {isRTL 
                          ? `تبقى ${available} أيام فقط من ${typeConfig.labelAr}`
                          : `Only ${available} ${typeConfig.labelEn.toLowerCase()} days remaining`}
                      </span>
                    </div>
                  )}

                  {/* No quota left warning */}
                  {available <= 0 && (
                    <div className={`flex items-center gap-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-xs ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>
                        {isRTL 
                          ? `لا تتوفر أيام ${typeConfig.labelAr}`
                          : `No ${typeConfig.labelEn.toLowerCase()} days available`}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Info Card */}
      <Card className="border-0 shadow-lg bg-blue-50 dark:bg-blue-900/20">
        <CardContent className="py-4">
          <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <p className="text-sm text-blue-700 dark:text-blue-300 font-medium mb-1">
                {isRTL ? 'معلومات مهمة' : 'Important Information'}
              </p>
              <ul className={`text-xs text-blue-600 dark:text-blue-400 space-y-1 ${isRTL ? 'list-disc list-inside' : 'list-disc list-inside'}`}>
                <li>
                  {isRTL 
                    ? 'الأيام المعلقة هي طلبات الإجازة التي تنتظر الموافقة'
                    : 'Pending days are leave requests awaiting approval'}
                </li>
                <li>
                  {isRTL 
                    ? 'يتم تحديث الحصة تلقائياً عند الموافقة على الطلبات أو رفضها'
                    : 'Quota is automatically updated when requests are approved or rejected'}
                </li>
                <li>
                  {isRTL 
                    ? 'تواصل مع الإدارة إذا كنت بحاجة إلى حصة إضافية'
                    : 'Contact administration if you need additional quota'}
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuotaManager;