// ViewNotificationsModal.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import BaseViewModal from './BaseViewModal';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Separator } from '../../components/ui/separator';
import { Skeleton } from '../../components/ui/skeleton';
import {
  Bell, MessageCircle, AlertTriangle, CheckCircle, Clock,
  TrendingUp, Users, Eye, EyeOff, Send, Calendar, FileText,
  Award, DollarSign, CheckSquare, BookOpen, AlertCircle,
  GraduationCap, Briefcase, Shield
} from 'lucide-react';

const ViewNotificationsModalSkeleton = ({ isRTL }) => {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
        <CardContent className="p-6">
          <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Skeleton className="h-24 w-24 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-3 pt-1">
              <div className={`flex items-center gap-3 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-7 w-52" />
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
              <Skeleton className="h-4 w-48" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-3">
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-5 w-32" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-24 w-full rounded-lg" />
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
              {[1, 2, 3, 4].slice(0, i === 1 ? 4 : 3).map((j) => (
                <div key={j}>
                  {j > 1 && <Separator className="my-4" />}
                  <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-6 w-32 rounded-full" />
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
            <Skeleton className="h-5 w-28" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const ViewNotificationsModal = ({
  isOpen,
  onClose,
  data,
  isLoading = false,
  isRTL = false,
  currentLanguage = 'en',
  onEdit,
  onDelete,
  onSend,
  onMarkAsRead
}) => {
  const { t } = useTranslation();

  const getBilingualValue = (val) => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[currentLanguage] || val.en || val.ar || '';
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleDateString(
        currentLanguage === 'ar' ? 'ar-SA' : 'en-US',
        { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
      );
    } catch { return dateString; }
  };

  const getStatusConfig = (status) => {
    const statusMap = {
      draft: {
        label: 'notifications.status.draft',
        color: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/40 dark:text-gray-300 dark:border-gray-800',
        icon: FileText
      },
      published: {
        label: 'notifications.status.published',
        color: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800',
        icon: Send
      },
      archived: {
        label: 'notifications.status.archived',
        color: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800',
        icon: CheckCircle
      }
    };
    return statusMap[status] || statusMap['draft'];
  };

  const getPriorityConfig = (priority) => {
    const priorityMap = {
      low: {
        label: 'notifications.priority.low',
        color: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/40 dark:text-gray-300 dark:border-gray-800',
        icon: Bell
      },
      medium: {
        label: 'notifications.priority.medium',
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800',
        icon: AlertTriangle
      },
      high: {
        label: 'notifications.priority.high',
        color: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/40 dark:text-orange-300 dark:border-orange-800',
        icon: AlertTriangle
      },
      urgent: {
        label: 'notifications.priority.urgent',
        color: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800',
        icon: AlertCircle
      }
    };
    return priorityMap[priority] || priorityMap['medium'];
  };

  const getTypeConfig = (type) => {
    const typeMap = {
      announcement: {
        label: 'notifications.types.announcement',
        color: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800',
        icon: Bell
      },
      event: {
        label: 'notifications.types.event',
        color: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/40 dark:text-purple-300 dark:border-purple-800',
        icon: Calendar
      },
      assignment: {
        label: 'notifications.types.assignment',
        color: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800',
        icon: FileText
      },
      quiz: {
        label: 'notifications.types.quiz',
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800',
        icon: BookOpen
      },
      grade: {
        label: 'notifications.types.grade',
        color: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-300 dark:border-indigo-800',
        icon: Award
      },
      fee: {
        label: 'notifications.types.fee',
        color: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800',
        icon: DollarSign
      },
      attendance: {
        label: 'notifications.types.attendance',
        color: 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-800',
        icon: CheckSquare
      },
      other: {
        label: 'notifications.types.other',
        color: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/40 dark:text-gray-300 dark:border-gray-800',
        icon: MessageCircle
      }
    };
    return typeMap[type] || typeMap['other'];
  };

  const getAudienceConfig = (audience) => {
    const audienceMap = {
      all: {
        label: 'notifications.targetAudience.all',
        color: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800',
        icon: Eye
      },
      students: {
        label: 'notifications.targetAudience.students',
        color: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800',
        icon: GraduationCap
      },
      teachers: {
        label: 'notifications.targetAudience.teachers',
        color: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/40 dark:text-purple-300 dark:border-purple-800',
        icon: Users
      },
      staff: {
        label: 'notifications.targetAudience.staff',
        color: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/40 dark:text-orange-300 dark:border-orange-800',
        icon: Briefcase
      },
      parents: {
        label: 'notifications.targetAudience.parents',
        color: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-300 dark:border-indigo-800',
        icon: Users
      },
      admin: {
        label: 'notifications.targetAudience.admin',
        color: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800',
        icon: Shield
      },
      specific: {
        label: 'notifications.targetAudience.specific',
        color: 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-800',
        icon: EyeOff
      }
    };
    return audienceMap[audience] || audienceMap['all'];
  };

  const getNotificationInitials = (text) => {
    if (!text) return 'N';
    return text.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getSenderInitials = (name) => {
    if (!name) return 'S';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const calculateReadRate = (d) => {
    if (!d?.readCount || !d?.totalRecipients || d.totalRecipients === 0) return '0%';
    return ((d.readCount / d.totalRecipients) * 100).toFixed(1) + '%';
  };

  const renderContent = () => {
    if (isLoading) {
      return <ViewNotificationsModalSkeleton isRTL={isRTL} />;
    }

    if (!data) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-muted-foreground font-medium">
              {isRTL ? 'لا توجد بيانات للإشعار' : 'No notification data available'}
            </p>
          </div>
        </div>
      );
    }

    const title = getBilingualValue(data.title);
    const message = getBilingualValue(data.message);
    const statusConfig = getStatusConfig(data.status);
    const priorityConfig = getPriorityConfig(data.priority);
    const typeConfig = getTypeConfig(data.type);
    const audienceConfig = getAudienceConfig(data.targetAudience);
    const StatusIcon = statusConfig.icon;
    const PriorityIcon = priorityConfig.icon;
    const TypeIcon = typeConfig.icon;
    const AudienceIcon = audienceConfig.icon;

    const sections = [
      {
        title: 'notifications.basicInfo',
        icon: Bell,
        color: 'text-emerald-600',
        fields: [
          { key: 'title', label: 'notifications.form.title', icon: Bell },
          { key: 'type', label: 'notifications.form.type', icon: TypeIcon },
          { key: 'priority', label: 'notifications.form.priority', icon: PriorityIcon },
          { key: 'status', label: 'common.status', icon: StatusIcon }
        ]
      },
      {
        title: 'notifications.targetInfo',
        icon: Users,
        color: 'text-blue-600',
        fields: [
          { key: 'targetAudience', label: 'notifications.form.targetAudience', icon: AudienceIcon },
          { key: 'targetClasses', label: 'notifications.targetClasses', icon: GraduationCap },
          { key: 'readStats', label: 'notifications.readRate', icon: TrendingUp }
        ]
      },
      {
        title: 'notifications.dateTimeInfo',
        icon: Calendar,
        color: 'text-purple-600',
        fields: [
          { key: 'validFrom', label: 'notifications.form.validFrom', icon: Calendar },
          { key: 'validUntil', label: 'notifications.form.validUntil', icon: Clock },
          { key: 'sentBy', label: 'notifications.form.sentBy', icon: Users }
        ]
      }
    ];

    return (
      <>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
          <CardContent className="p-6">
            <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Avatar className="h-24 w-24 border-4 border-white dark:border-gray-800 shadow-lg flex-shrink-0">
                <AvatarFallback className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-2xl">
                  {getNotificationInitials(title)}
                </AvatarFallback>
              </Avatar>

              <div className={`flex-1 ${isRTL ? 'text-right' : ''}`}>
                <div className={`flex items-center gap-3 mb-2 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
                  <div className={`flex gap-2 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Badge className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${priorityConfig.color} ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <PriorityIcon className="w-3 h-3 flex-shrink-0" />
                      {t(priorityConfig.label)}
                    </Badge>
                    <Badge className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${typeConfig.color} ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <TypeIcon className="w-3 h-3 flex-shrink-0" />
                      {t(typeConfig.label)}
                    </Badge>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {data.type ? t(`notifications.types.${data.type}`) : ''} • {formatDate(data.createdAt)}
                </p>

                <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${isRTL ? 'text-right' : ''}`}>
                  <div className="bg-white/60 dark:bg-gray-800/60 p-3 rounded-lg">
                    <div className={`flex items-center gap-2 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Users className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {isRTL ? 'المستهدفين' : 'Audience'}
                      </span>
                    </div>
                    <Badge className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${audienceConfig.color}`}>
                      <AudienceIcon className="w-3 h-3 flex-shrink-0" />
                      {t(audienceConfig.label)}
                    </Badge>
                  </div>

                  <div className="bg-white/60 dark:bg-gray-800/60 p-3 rounded-lg">
                    <div className={`flex items-center gap-2 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <TrendingUp className="h-4 w-4 text-blue-600 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {t('notifications.readRate')}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {calculateReadRate(data)}
                    </p>
                  </div>

                  <div className="bg-white/60 dark:bg-gray-800/60 p-3 rounded-lg">
                    <div className={`flex items-center gap-2 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Calendar className="h-4 w-4 text-purple-600 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {isRTL ? 'من' : 'From'}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {formatDate(data.validFrom).split(',')[0]}
                    </p>
                  </div>

                  <div className="bg-white/60 dark:bg-gray-800/60 p-3 rounded-lg">
                    <div className={`flex items-center gap-2 mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Clock className="h-4 w-4 text-orange-600 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {isRTL ? 'حتى' : 'Until'}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {data.validUntil
                        ? formatDate(data.validUntil).split(',')[0]
                        : t('notifications.noExpiry')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {message && (
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <MessageCircle className="h-5 w-5 text-indigo-600 flex-shrink-0" />
                {t('notifications.form.message')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg ${isRTL ? 'text-right' : ''}`}>
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                  {message}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {sections.map((section, sectionIndex) => (
          <Card key={sectionIndex} className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <section.icon className={`h-5 w-5 ${section.color} flex-shrink-0`} />
                {t(section.title)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {section.fields.map((field, fieldIndex) => {
                  let value;
                  const sStatusConfig = getStatusConfig(data.status);
                  const sPriorityConfig = getPriorityConfig(data.priority);
                  const sTypeConfig = getTypeConfig(data.type);
                  const sAudienceConfig = getAudienceConfig(data.targetAudience);
                  const SStatusIcon = sStatusConfig.icon;
                  const SPriorityIcon = sPriorityConfig.icon;
                  const STypeIcon = sTypeConfig.icon;
                  const SAudienceIcon = sAudienceConfig.icon;

                  switch (field.key) {
                    case 'title':
                      value = title;
                      break;
                    case 'readStats':
                      value = `${data.readCount || 0}/${data.totalRecipients || 0} (${calculateReadRate(data)})`;
                      break;
                    case 'targetClasses':
                      value = Array.isArray(data.targetClasses)
                        ? data.targetClasses.map(c => getBilingualValue(c.name || c)).join(', ')
                        : getBilingualValue(data.targetClasses);
                      break;
                    case 'validFrom':
                    case 'validUntil':
                    case 'createdAt':
                    case 'updatedAt':
                      value = formatDate(data[field.key]);
                      break;
                    case 'sentBy':
                      value = data.sentBy
                        ? getBilingualValue(data.sentBy.name || data.sentBy)
                        : '-';
                      break;
                    default:
                      value = data[field.key];
                  }

                  if (!value && value !== 0 && field.key !== 'targetClasses') return null;

                  return (
                    <div key={field.key}>
                      {fieldIndex > 0 && <Separator className="my-4" />}
                      <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 shrink-0">
                          <field.icon className="h-4 w-4 text-gray-500" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                            {t(field.label)}
                          </h4>
                          {field.key === 'type' ? (
                            <Badge className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${sTypeConfig.color}`}>
                              <STypeIcon className="w-3 h-3 flex-shrink-0" />
                              {t(sTypeConfig.label)}
                            </Badge>
                          ) : field.key === 'priority' ? (
                            <Badge className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${sPriorityConfig.color}`}>
                              <SPriorityIcon className="w-3 h-3 flex-shrink-0" />
                              {t(sPriorityConfig.label)}
                            </Badge>
                          ) : field.key === 'status' ? (
                            <Badge className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${sStatusConfig.color}`}>
                              <SStatusIcon className="w-3 h-3 flex-shrink-0" />
                              {t(sStatusConfig.label)}
                            </Badge>
                          ) : field.key === 'targetAudience' ? (
                            <Badge className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${sAudienceConfig.color}`}>
                              <SAudienceIcon className="w-3 h-3 flex-shrink-0" />
                              {t(sAudienceConfig.label)}
                            </Badge>
                          ) : field.key === 'targetClasses' && Array.isArray(data.targetClasses) ? (
                            <div className="flex flex-wrap gap-2 mt-1">
                              {data.targetClasses.map((cls, idx) => (
                                <Badge
                                  key={idx}
                                  variant="secondary"
                                  className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700"
                                >
                                  {getBilingualValue(cls.name || cls)}
                                </Badge>
                              ))}
                            </div>
                          ) : field.key === 'sentBy' ? (
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6 flex-shrink-0">
                                <AvatarFallback className="text-xs bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
                                  {getSenderInitials(value)}
                                </AvatarFallback>
                              </Avatar>
                              <p className="text-gray-900 dark:text-white font-medium">{value}</p>
                            </div>
                          ) : (
                            <p className="text-gray-900 dark:text-white font-medium">{value}</p>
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

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <TrendingUp className="h-5 w-5 text-teal-600 flex-shrink-0" />
              {isRTL ? 'الإحصائيات' : 'Statistics'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-300">
                  {data.readCount || 0}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {isRTL ? 'تم القراءة' : 'Read Count'}
                </p>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                  {data.totalRecipients || 0}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {isRTL ? 'إجمالي المستلمين' : 'Total Recipients'}
                </p>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-300">
                  {calculateReadRate(data)}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {isRTL ? 'معدل القراءة' : 'Read Rate'}
                </p>
              </div>
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-300">
                  {data.priority ? t(`notifications.priority.${data.priority}`) : 'Medium'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {isRTL ? 'الأولوية' : 'Priority'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </>
    );
  };

  const customButtons = !isLoading && !!data
    ? [
        ...(data.status === 'draft' && onSend
          ? [{
              label: isRTL ? 'إرسال الإشعار' : 'Send Notification',
              variant: 'outline',
              className: 'border-green-200 dark:border-green-700 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30',
              onClick: () => { onSend(data); onClose(); }
            }]
          : []),
        ...(data.status === 'published' && onMarkAsRead
          ? [{
              label: isRTL ? 'تعليم كمقروء' : 'Mark as Read',
              variant: 'outline',
              className: 'border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30',
              onClick: () => { onMarkAsRead(data); onClose(); }
            }]
          : [])
      ]
    : [];

  return (
    <BaseViewModal
      isOpen={isOpen}
      onClose={onClose}
      data={data}
      isLoading={isLoading}
      type="notification"
      title={isRTL ? 'تفاصيل الإشعار' : 'Notification Details'}
      description={isRTL ? 'عرض معلومات الإشعار الكاملة' : 'View complete notification information'}
      gradient="from-emerald-500 to-emerald-600"
      isRTL={isRTL}
      currentLanguage={currentLanguage}
      onEdit={onEdit}
      onDelete={onDelete}
      showEditButton={!isLoading && !!data}
      showEmailButton={false}
      showDeleteButton={false}
      customButtons={customButtons}
    >
      {renderContent()}
    </BaseViewModal>
  );
};

export default ViewNotificationsModal;