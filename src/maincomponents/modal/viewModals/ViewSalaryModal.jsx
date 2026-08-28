// ViewSalaryModal.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import BaseViewModal from './BaseViewModal';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Separator } from '../../components/ui/separator';
import { Skeleton } from '../../components/ui/skeleton';
import {
  User,
  DollarSign,
  Calendar,
  Clock,
  CreditCard,
  Building,
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock4,
  AlertTriangle,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

const ViewSalaryModalSkeleton = ({ isRTL }) => {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
        <CardContent className="p-6">
          <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Skeleton className="h-24 w-24 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-3 pt-1">
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-7 w-48" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton className="h-4 w-56" />
              <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-36" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {[1, 2, 3].map((i) => (
        <Card key={i} className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Skeleton className="h-5 w-5 rounded" />
              <Skeleton className="h-5 w-40" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].slice(0, i === 2 ? 2 : i === 3 ? 2 : 4).map((j) => (
                <div key={j}>
                  {j > 1 && <Separator className="my-4" />}
                  <div
                    className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-5 w-48" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-3">
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-5 w-32" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-20 w-full rounded-lg" />
        </CardContent>
      </Card>
    </div>
  );
};

const ViewSalaryModal = ({
  isOpen,
  onClose,
  data,
  isLoading = false,
  isRTL = false,
  currentLanguage = 'en',
  onEdit,
  onProcessPayment,
  onDelete
}) => {
  const { t } = useTranslation();

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(
      currentLanguage === 'ar' ? 'ar-SA' : 'en-US',
      { year: 'numeric', month: 'long', day: 'numeric' }
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat(currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getMonthName = (month) => {
    const monthNames = {
      '1': t('salary.months.1'),
      '2': t('salary.months.2'),
      '3': t('salary.months.3'),
      '4': t('salary.months.4'),
      '5': t('salary.months.5'),
      '6': t('salary.months.6'),
      '7': t('salary.months.7'),
      '8': t('salary.months.8'),
      '9': t('salary.months.9'),
      '10': t('salary.months.10'),
      '11': t('salary.months.11'),
      '12': t('salary.months.12')
    };
    return monthNames[month] || `Month ${month}`;
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusConfig = (status) => {
    const statusMap = {
      paid: {
        label: 'salary.status.paid',
        color:
          'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800',
        icon: CheckCircle
      },
      unpaid: {
        label: 'salary.status.unpaid',
        color:
          'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800',
        icon: XCircle
      },
      partial: {
        label: 'salary.status.partial',
        color:
          'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800',
        icon: AlertCircle
      },
      processing: {
        label: 'salary.status.processing',
        color:
          'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800',
        icon: Clock4
      },
      overdue: {
        label: 'salary.status.overdue',
        color:
          'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/40 dark:text-orange-300 dark:border-orange-800',
        icon: AlertTriangle
      }
    };
    return statusMap[status] || statusMap['unpaid'];
  };

  const renderContent = () => {
    if (isLoading) {
      return <ViewSalaryModalSkeleton isRTL={isRTL} />;
    }

    if (!data) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto">
              <DollarSign className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-muted-foreground font-medium">
              {t('salary.messages.noData', 'No salary data available')}
            </p>
          </div>
        </div>
      );
    }

    const statusConfig = getStatusConfig(data.paymentStatus);
    const StatusIcon = statusConfig.icon;

    const sections = [
      {
        title: 'salary.basicInfo',
        icon: FileText,
        color: 'text-indigo-600',
        fields: [
          { key: 'teacher', label: 'salary.form.staff', icon: User },
          { key: 'period', label: 'salary.form.month', icon: Calendar },
          { key: 'amountDetails', label: 'salary.form.amount', icon: DollarSign },
          { key: 'paymentStatus', label: 'salary.form.paymentStatus', icon: StatusIcon }
        ]
      },
      {
        title: 'salary.paymentInfo',
        icon: CreditCard,
        color: 'text-green-600',
        fields: [
          { key: 'dueDate', label: 'salary.form.dueDate', icon: Clock },
          { key: 'paymentDate', label: 'salary.form.paymentDate', icon: CreditCard }
        ]
      },
      {
        title: 'salary.attendanceInfo',
        icon: Building,
        color: 'text-blue-600',
        fields: [
          { key: 'hoursWorked', label: 'salary.form.hoursWorked', icon: Clock },
          { key: 'attendanceRecord', label: 'attendance.dailyAttendance', icon: Building }
        ]
      }
    ];

    return (
      <>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
          <CardContent className="p-6">
            <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Avatar className="h-24 w-24 border-4 border-white dark:border-gray-800 shadow-lg flex-shrink-0">
                <AvatarFallback className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white text-2xl">
                  {getUserInitials(data.teacher?.name)}
                </AvatarFallback>
              </Avatar>

              <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                <div
                  className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {data.teacher?.name}
                  </h2>
                  <Badge
                    className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${statusConfig.color} ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {t(statusConfig.label)}
                  </Badge>
                </div>

                <p className={`text-gray-600 dark:text-gray-400 mb-4 ${isRTL ? 'text-right' : ''}`}>
                  {data.teacher?.role} • {data.teacher?.teacherId}
                </p>

                <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div
                    className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Calendar className="h-4 w-4 text-indigo-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {getMonthName(data.month)} {data.year}
                    </span>
                  </div>

                  <div
                    className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {formatCurrency(data.amount)}
                    </span>
                  </div>

                  {data.dueDate && (
                    <div
                      className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {t('salary.form.dueDate')}: {formatDate(data.dueDate)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {sections.map((section, sectionIndex) => (
          <Card key={sectionIndex} className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle
                className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <section.icon className={`h-5 w-5 ${section.color}`} />
                {t(section.title)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {section.fields.map((field, fieldIndex) => (
                  <div key={field.key}>
                    {fieldIndex > 0 && <Separator className="my-4" />}
                    <div
                      className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <div
                        className={`p-2 rounded-lg bg-gray-50 dark:bg-gray-800 flex-shrink-0 ${isRTL ? 'ml-2' : 'mr-2'}`}
                      >
                        <field.icon className="h-4 w-4 text-gray-500" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                          {t(field.label)}
                        </h4>

                        {field.key === 'teacher' ? (
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-indigo-100 text-indigo-600 text-xs">
                                {getUserInitials(data.teacher?.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-gray-900 dark:text-white font-medium">
                                {data.teacher?.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {data.teacher?.role} • {data.teacher?.teacherId}
                              </p>
                            </div>
                          </div>
                        ) : field.key === 'period' ? (
                          <p className="text-gray-900 dark:text-white font-medium">
                            {getMonthName(data.month)} {data.year}
                          </p>
                        ) : field.key === 'amountDetails' ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {t('salary.form.baseAmount')}
                              </span>
                              <span className="font-medium">
                                {formatCurrency(data.baseAmount)}
                              </span>
                            </div>
                            {data.bonus > 0 && (
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                                  <TrendingUp className="w-3 h-3 text-green-500" />
                                  {t('salary.form.bonus')}
                                </span>
                                <span className="font-medium text-green-600 dark:text-green-400">
                                  +{formatCurrency(data.bonus)}
                                </span>
                              </div>
                            )}
                            {data.deductions > 0 && (
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                                  <TrendingDown className="w-3 h-3 text-red-500" />
                                  {t('salary.form.deductions')}
                                </span>
                                <span className="font-medium text-red-600 dark:text-red-400">
                                  -{formatCurrency(data.deductions)}
                                </span>
                              </div>
                            )}
                            <Separator />
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-gray-900 dark:text-white">
                                {t('salary.form.amount')}
                              </span>
                              <span className="text-lg font-bold text-gray-900 dark:text-white">
                                {formatCurrency(data.amount)}
                              </span>
                            </div>
                          </div>
                        ) : field.key === 'paymentStatus' ? (
                          <Badge
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${statusConfig.color}`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {t(statusConfig.label)}
                          </Badge>
                        ) : field.key === 'dueDate' ? (
                          <p className="text-gray-900 dark:text-white font-medium">
                            {formatDate(data.dueDate)}
                          </p>
                        ) : field.key === 'paymentDate' ? (
                          <p
                            className={`font-medium ${
                              !data.paymentDate
                                ? 'text-gray-400 dark:text-gray-500'
                                : 'text-gray-900 dark:text-white'
                            }`}
                          >
                            {data.paymentDate ? formatDate(data.paymentDate) : '-'}
                          </p>
                        ) : field.key === 'hoursWorked' ? (
                          <div className="space-y-2">
                            <p className="text-gray-900 dark:text-white font-medium">
                              {data.hoursWorked || 0} {t('common.hours')}
                            </p>
                            {data.hourlyRate && (
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {t('salary.form.hourlyRate')}:{' '}
                                {formatCurrency(data.hourlyRate)}/{t('common.hours')}
                              </p>
                            )}
                          </div>
                        ) : field.key === 'attendanceRecord' ? (
                          data.attendanceRecord ? (
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                  {t('attendance.status.present')}
                                </p>
                                <p className="text-lg font-bold text-green-600 dark:text-green-400">
                                  {data.attendanceRecord.presentDays || 0}/
                                  {data.attendanceRecord.workingDays || 0}
                                </p>
                              </div>
                              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                  {t('attendance.status.absent')}
                                </p>
                                <p className="text-lg font-bold text-red-600 dark:text-red-400">
                                  {data.attendanceRecord.absentDays || 0}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <p className="text-gray-400 dark:text-gray-500 text-sm">
                              {isRTL ? 'لا توجد بيانات حضور' : 'No attendance data'}
                            </p>
                          )
                        ) : (
                          <p className="text-gray-900 dark:text-white font-medium">
                            {data[field.key]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {data.remarks && (
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle
                className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <FileText className="h-5 w-5 text-gray-600" />
                {isRTL ? 'ملاحظات' : 'Remarks'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                {data.remarks}
              </p>
            </CardContent>
          </Card>
        )}
      </>
    );
  };

  return (
    <BaseViewModal
      isOpen={isOpen}
      onClose={onClose}
      data={data}
      type="salary"
      title={isRTL ? 'تفاصيل الراتب' : 'Salary Details'}
      description={
        isRTL
          ? 'عرض معلومات الراتب الكاملة'
          : 'View complete salary information'
      }
      gradient="from-indigo-500 to-indigo-600"
      isRTL={isRTL}
      currentLanguage={currentLanguage}
      onEdit={onEdit}
      onDelete={onDelete}
      showEditButton={!isLoading && !!data}
      showEmailButton={false}
      showDeleteButton={false}
      customButtons={
        !isLoading && !!data && data.paymentStatus !== 'paid'
          ? [
              {
                label: isRTL ? 'معالجة الدفع' : 'Process Payment',
                variant: 'outline',
                className:
                  'border-green-200 dark:border-green-700 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30',
                onClick: onProcessPayment
              }
            ]
          : []
      }
    >
      {renderContent()}
    </BaseViewModal>
  );
};

export default ViewSalaryModal;