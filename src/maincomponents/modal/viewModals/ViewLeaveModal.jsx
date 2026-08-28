// ViewLeaveModal.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import BaseViewModal from './BaseViewModal';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Separator } from '../../components/ui/separator';
import { Skeleton } from '../../components/ui/skeleton';
import {
  Calendar,
  Clock,
  FileText,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  CalendarDays,
  GraduationCap,
  Building,
  Clock3,
  BookOpen
} from 'lucide-react';

const ViewLeaveModalSkeleton = ({ isRTL }) => {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20">
        <CardContent className="p-6">
          <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Skeleton className="h-20 w-20 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-3 pt-1">
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-6 w-44" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <div className={`flex flex-wrap gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-24" />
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
              <Skeleton className="h-5 w-36" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].slice(0, i === 1 ? 4 : i === 2 ? 4 : 3).map((j) => (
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
            <Skeleton className="h-5 w-44" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <Skeleton className="h-2 w-2 rounded-full flex-shrink-0" />
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <Skeleton className="h-4 w-32 mb-3" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 w-full rounded-lg" />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const ViewLeaveModal = ({
  isOpen,
  onClose,
  data,
  isLoading = false,
  isRTL = false,
  currentLanguage = 'en',
  onEdit,
  onDelete,
  onApprove,
  onReject,
  onCancel,
  showActionButtons = true
}) => {
  const { t } = useTranslation();

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(
      currentLanguage === 'ar' ? 'ar-SA' : 'en-US',
      { year: 'numeric', month: 'long', day: 'numeric' }
    );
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
      pending: {
        label: 'leave.status.pending',
        color:
          'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800',
        icon: Clock
      },
      approved: {
        label: 'leave.status.approved',
        color:
          'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800',
        icon: CheckCircle
      },
      rejected: {
        label: 'leave.status.rejected',
        color:
          'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800',
        icon: XCircle
      },
      cancelled: {
        label: 'leave.status.cancelled',
        color:
          'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/40 dark:text-gray-300 dark:border-gray-800',
        icon: AlertCircle
      }
    };
    return statusMap[status] || statusMap['pending'];
  };

  const getLeaveTypeConfig = (type) => {
    const typeMap = {
      sick: {
        label: 'leave.types.sick',
        color:
          'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300',
        icon: AlertCircle
      },
      casual: {
        label: 'leave.types.casual',
        color:
          'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300',
        icon: CalendarDays
      },
      annual: {
        label: 'leave.types.annual',
        color:
          'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300',
        icon: Calendar
      },
      unpaid: {
        label: 'leave.types.unpaid',
        color:
          'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-300',
        icon: FileText
      },
      other: {
        label: 'leave.types.other',
        color:
          'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300',
        icon: Clock3
      }
    };
    return typeMap[type] || typeMap['other'];
  };

  const getRoleLabel = (role) => {
    return t(`leave.roles.${role}`) || role;
  };

  const renderContent = () => {
    if (isLoading) {
      return <ViewLeaveModalSkeleton isRTL={isRTL} />;
    }

    if (!data) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-muted-foreground font-medium">
              {t('leave.messages.noData', 'No leave data available')}
            </p>
          </div>
        </div>
      );
    }

    const statusConfig = getStatusConfig(data.status);
    const leaveTypeConfig = getLeaveTypeConfig(data.leaveType);
    const StatusIcon = statusConfig.icon;
    const LeaveTypeIcon = leaveTypeConfig.icon;

    const sections = [
      {
        title: 'leave.basicInfo',
        icon: User,
        color: 'text-blue-600',
        fields: [
          { key: 'userName', label: 'leave.form.user', icon: User },
          { key: 'userRole', label: 'leave.form.userRole', icon: Building },
          { key: 'leaveType', label: 'leave.form.leaveType', icon: LeaveTypeIcon },
          { key: 'academicYear', label: 'leave.form.academicYear', icon: Calendar },
          ...(data.userRole === 'student'
            ? [
                { key: 'grade', label: 'students.form.grade', icon: GraduationCap },
                { key: 'class', label: 'students.form.class', icon: Building }
              ]
            : [{ key: 'department', label: 'staff.form.department', icon: Building }])
        ]
      },
      {
        title: 'leave.dateInfo',
        icon: Calendar,
        color: 'text-green-600',
        fields: [
          { key: 'startDate', label: 'leave.form.startDate', icon: Calendar },
          { key: 'endDate', label: 'leave.form.endDate', icon: Calendar },
          { key: 'totalDays', label: 'common.duration', icon: Clock },
          { key: 'reason', label: 'leave.form.reason', icon: FileText }
        ]
      },
      {
        title: 'leave.statusInfo',
        icon: CheckCircle,
        color: 'text-purple-600',
        fields: [
          { key: 'status', label: 'common.status', icon: StatusIcon },
          ...(data.approvedBy
            ? [
                { key: 'approvedBy', label: 'leave.form.approvedBy', icon: User },
                {
                  key: 'approvalDate',
                  label: 'leave.form.approvalDate',
                  icon: Calendar
                }
              ]
            : []),
          ...(data.rejectReason
            ? [{ key: 'rejectReason', label: 'leave.form.rejectReason', icon: AlertCircle }]
            : [])
        ]
      }
    ];

    const customButtons = [];
    if (showActionButtons) {
      if (data.status === 'pending') {
        customButtons.push(
          {
            label: t('leave.actions.approveLeave'),
            onClick: () => onApprove?.(data),
            variant: 'default',
            className: 'bg-green-600 hover:bg-green-700 text-white'
          },
          {
            label: t('leave.actions.rejectLeave'),
            onClick: () => onReject?.(data),
            variant: 'destructive',
            className: 'bg-red-600 hover:bg-red-700 text-white'
          }
        );
      }
      if (data.status !== 'cancelled') {
        customButtons.push({
          label: t('leave.actions.cancelLeave'),
          onClick: () => onCancel?.(data),
          variant: 'outline',
          className:
            'border-red-200 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/30'
        });
      }
    }

    return (
      <>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20">
          <CardContent className="p-6">
            <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Avatar className="h-20 w-20 border-4 border-white dark:border-gray-800 shadow-lg flex-shrink-0">
                <AvatarImage src={data.avatar} alt={data.userName} />
                <AvatarFallback className="bg-gradient-to-r from-teal-500 to-teal-600 text-white text-xl">
                  {getUserInitials(data.userName)}
                </AvatarFallback>
              </Avatar>

              <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                <div
                  className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {data.userName}
                  </h2>
                  <Badge
                    className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${statusConfig.color} ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {t(statusConfig.label)}
                  </Badge>
                </div>

                <div
                  className={`flex flex-wrap gap-4 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <Badge className={`flex items-center gap-1 ${leaveTypeConfig.color}`}>
                    <LeaveTypeIcon className="w-3 h-3" />
                    {t(leaveTypeConfig.label)}
                  </Badge>
                  <Badge variant="outline" className="border-gray-300 dark:border-gray-700">
                    {getRoleLabel(data.userRole)}
                  </Badge>
                  {data.userRole === 'student' && data.grade && (
                    <Badge variant="outline" className="border-blue-300 dark:border-blue-700">
                      {t(`students.grade.${data.grade}`) || data.grade}
                    </Badge>
                  )}
                </div>

                <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div
                    className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">
                      {formatDate(data.startDate)} - {formatDate(data.endDate)}
                    </span>
                  </div>
                  <div
                    className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">
                      {data.totalDays} {t('common.days').toLowerCase()}
                    </span>
                  </div>
                  {data.academicYear && (
                    <div
                      className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <CalendarDays className="h-4 w-4" />
                      <span className="text-sm">{data.academicYear}</span>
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
                {section.fields.map((field, fieldIndex) => {
                  const value = data[field.key];
                  const FieldIcon = field.icon;

                  if (
                    !value &&
                    value !== 0 &&
                    field.key !== 'totalDays' &&
                    field.key !== 'reason'
                  )
                    return null;

                  return (
                    <div key={field.key}>
                      {fieldIndex > 0 && <Separator className="my-4" />}
                      <div
                        className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}
                      >
                        <div
                          className={`p-2 rounded-lg bg-gray-50 dark:bg-gray-800 flex-shrink-0 ${isRTL ? 'ml-2' : 'mr-2'}`}
                        >
                          <FieldIcon className="h-4 w-4 text-gray-500" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                            {t(field.label)}
                          </h4>

                          {field.key === 'startDate' ||
                          field.key === 'endDate' ||
                          field.key === 'approvalDate' ? (
                            <p className="text-gray-900 dark:text-white font-medium">
                              {formatDate(value)}
                            </p>
                          ) : field.key === 'leaveType' ? (
                            <Badge
                              className={`inline-flex items-center gap-1 px-2 py-1 ${leaveTypeConfig.color}`}
                            >
                              <LeaveTypeIcon className="w-3 h-3" />
                              {t(leaveTypeConfig.label)}
                            </Badge>
                          ) : field.key === 'status' ? (
                            <Badge
                              className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${statusConfig.color}`}
                            >
                              <StatusIcon className="w-3 h-3" />
                              {t(statusConfig.label)}
                            </Badge>
                          ) : field.key === 'userRole' ? (
                            <p className="text-gray-900 dark:text-white font-medium">
                              {getRoleLabel(value)}
                            </p>
                          ) : field.key === 'grade' || field.key === 'class' ? (
                            <p className="text-gray-900 dark:text-white font-medium">
                              {t(`students.${field.key}.${value}`) || value}
                            </p>
                          ) : field.key === 'reason' ? (
                            <p className="text-gray-900 dark:text-white font-medium whitespace-pre-line">
                              {value}
                            </p>
                          ) : field.key === 'totalDays' ? (
                            <div className="flex items-center gap-2">
                              <span className="text-gray-900 dark:text-white font-medium">
                                {value} {t('common.days').toLowerCase()}
                              </span>
                              <Badge
                                variant="outline"
                                className="border-blue-300 dark:border-blue-700"
                              >
                                {t('leave.totalDays')}
                              </Badge>
                            </div>
                          ) : (
                            <p className="text-gray-900 dark:text-white font-medium">
                              {value}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        {Array.isArray(data.attachments) && data.attachments.length > 0 && (
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle
                className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <Download className="h-5 w-5 text-orange-600" />
                {isRTL ? 'المرفقات' : 'Attachments'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.attachments.map((attachment, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded">
                        <FileText className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {attachment.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {attachment.type?.toUpperCase()} •{' '}
                          {(attachment.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => window.open(attachment.url || '#', '_blank')}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
                    >
                      {t('leave.actions.downloadAttachment')}
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle
              className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <BookOpen className="h-5 w-5 text-teal-600" />
              {isRTL ? 'ملخص تقدم الإجازة' : 'Leave Progress Summary'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                  {isRTL ? 'مسار الحالة' : 'Status Timeline'}
                </h4>
                <div className="space-y-3">
                  <div
                    className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {t('leave.status.pending')}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(data.createdAt)}
                      </p>
                    </div>
                  </div>

                  {data.approvalDate && (
                    <div
                      className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {t('leave.status.approved')}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(data.approvalDate)}
                        </p>
                      </div>
                    </div>
                  )}

                  {data.rejectReason && (
                    <div
                      className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {t('leave.status.rejected')}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(data.approvalDate)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                  {isRTL ? 'ملخص المدة' : 'Duration Summary'}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div
                    className={`p-3 rounded-lg bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/30 ${isRTL ? 'text-right' : ''}`}
                  >
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {t('leave.totalDays')}
                    </p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      {data.totalDays || 0}
                    </p>
                  </div>

                  <div
                    className={`p-3 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/30 ${isRTL ? 'text-right' : ''}`}
                  >
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {t('leave.form.leaveType')}
                    </p>
                    <Badge
                      className={`inline-flex items-center gap-1 px-2 py-1 mt-1 ${leaveTypeConfig.color}`}
                    >
                      <LeaveTypeIcon className="w-3 h-3" />
                      {t(leaveTypeConfig.label)}
                    </Badge>
                  </div>

                  <div
                    className={`p-3 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/30 ${isRTL ? 'text-right' : ''}`}
                  >
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {t('common.status')}
                    </p>
                    <Badge
                      className={`inline-flex items-center gap-1 px-2 py-1 mt-1 text-xs font-semibold border ${statusConfig.color}`}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {t(statusConfig.label)}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </>
    );
  };

  return (
    <BaseViewModal
      isOpen={isOpen}
      onClose={onClose}
      data={data}
      type="leave"
      title={t('leave.leaveDetails')}
      description={
        isRTL ? 'عرض معلومات الإجازة الكاملة' : 'View complete leave information'
      }
      gradient="from-teal-500 to-teal-600"
      isRTL={isRTL}
      currentLanguage={currentLanguage}
      onEdit={onEdit}
      onDelete={onDelete}
      showEditButton={!isLoading && !!data && !!onEdit && data.status === 'pending'}
      showEmailButton={false}
      showDeleteButton={!isLoading && !!data && !!onDelete}
      customButtons={
        !isLoading && !!data
          ? (() => {
              const btns = [];
              if (showActionButtons) {
                if (data.status === 'pending') {
                  btns.push(
                    {
                      label: t('leave.actions.approveLeave'),
                      onClick: () => onApprove?.(data),
                      variant: 'default',
                      className: 'bg-green-600 hover:bg-green-700 text-white'
                    },
                    {
                      label: t('leave.actions.rejectLeave'),
                      onClick: () => onReject?.(data),
                      variant: 'destructive',
                      className: 'bg-red-600 hover:bg-red-700 text-white'
                    }
                  );
                }
                if (data.status !== 'cancelled') {
                  btns.push({
                    label: t('leave.actions.cancelLeave'),
                    onClick: () => onCancel?.(data),
                    variant: 'outline',
                    className:
                      'border-red-200 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/30'
                  });
                }
              }
              return btns;
            })()
          : []
      }
    >
      {renderContent()}
    </BaseViewModal>
  );
};

export default ViewLeaveModal;