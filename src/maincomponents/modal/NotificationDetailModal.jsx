// src/components/modal/NotificationDetailModal.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle, Download, Users, Calendar, FileText, Link as LinkIcon, User } from 'lucide-react';
import { Button } from '@maincomponents/components/ui/button';
import BaseModal from '@maincomponents/modal/BaseModal';
import { Badge } from '@maincomponents/components/ui/badge';

const NotificationDetailModal = ({ 
  notification, 
  isOpen, 
  onClose, 
  isRTL = false 
}) => {
  const { t, i18n } = useTranslation();

  if (!notification) return null;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'medium': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const getTypeLabel = (type) => {
    const typeLabels = {
      'announcement': t('notifications.types.announcement', 'Announcement'),
      'event': t('notifications.types.event', 'Event'),
      'assignment': t('notifications.types.assignment', 'Assignment'),
      'quiz': t('notifications.types.quiz', 'Quiz'),
      'grade': t('notifications.types.grade', 'Grade'),
      'fee': t('notifications.types.fee', 'Fee'),
      'attendance': t('notifications.types.attendance', 'Attendance'),
      'other': t('notifications.types.other', 'Other')
    };
    return typeLabels[type] || type;
  };

  const getAudienceLabel = (audience) => {
    const audienceLabels = {
      'all': t('notifications.audience.all', 'Everyone'),
      'students': t('notifications.audience.students', 'Students'),
      'teachers': t('notifications.audience.teachers', 'Teachers'),
      'staff': t('notifications.audience.staff', 'Staff'),
      'parents': t('notifications.audience.parents', 'Parents'),
      'admin': t('notifications.audience.admin', 'Administrators'),
      'specific': t('notifications.audience.specific', 'Specific Users')
    };
    return audienceLabels[audience] || audience;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      const locale = i18n.language === 'ar' ? 'ar-EG' : 'en-US'; 
      return date.toLocaleString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      return dateString || '';
    }
  };

  const handleDownloadAttachment = (attachment) => {
    if (attachment.path && attachment.path !== '#') {
      const link = document.createElement('a');
      link.href = attachment.path;
      link.download = attachment.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert(t('notifications.downloadDemo', 'Download unavailable'));
    }
  };

  const getBilingual = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return i18n.language === 'ar' 
      ? obj.ar || obj.en || '' 
      : obj.en || obj.ar || '';
  };

  const title = getBilingual(notification.title);
  const message = getBilingual(notification.message);

  const targetClasses = Array.isArray(notification.targetClasses) ? notification.targetClasses : [];
  const targetUsers = Array.isArray(notification.targetUsers) ? notification.targetUsers : [];
  const attachments = Array.isArray(notification.attachments) ? notification.attachments : [];

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="2xl"
      isRTL={isRTL}
      actions={
        <div className={`flex gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button variant="outline" onClick={onClose}>
            {t('common.close', 'Close')}
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Priority and Type Badges - Removed Blue Border/Background */}
        <div className={`flex flex-wrap items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {notification.priority && (
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(notification.priority)}`}>
              {notification.priority === 'urgent' && <AlertCircle className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />}
              {t(`notifications.priority.${notification.priority}`, notification.priority)}
            </div>
          )}
          {notification.type && (
            <Badge variant="outline" className="text-xs">
              {getTypeLabel(notification.type)}
            </Badge>
          )}
          {notification.targetAudience && (
            <Badge variant="secondary" className="text-xs">
              <Users className={`h-3 w-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
              {getAudienceLabel(notification.targetAudience)}
            </Badge>
          )}
        </div>

        {/* Message */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line text-sm leading-relaxed">
            {message}
          </p>
        </div>

        {/* Sender and Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notification.sentBy && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                <User className="h-4 w-4" /> 
                {t('notifications.sentBy', 'Sent By')}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {getBilingual(notification.sentBy.name)}
              </p>
              {notification.sentBy.email && (
                <p className="text-xs text-gray-500 mt-1">
                  {notification.sentBy.email}
                </p>
              )}
              {notification.sentBy.role && (
                <p className="text-xs text-gray-500 mt-1 capitalize">
                  {notification.sentBy.role}
                </p>
              )}
            </div>
          )}

          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Calendar className="h-4 w-4" /> 
              {t('notifications.dates', 'Dates')}
            </h4>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-xs text-gray-500">
                  {t('notifications.createdAt', 'Created')}:
                </span>
                <span className="text-xs text-gray-700 dark:text-gray-300">
                  {formatDate(notification.createdAt)}
                </span>
              </div>
              {notification.validFrom && (
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">
                    {t('notifications.validFrom', 'Valid From')}:
                  </span>
                  <span className="text-xs text-gray-700 dark:text-gray-300">
                    {formatDate(notification.validFrom)}
                  </span>
                </div>
              )}
              {notification.validUntil && (
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">
                    {t('notifications.validUntil', 'Valid Until')}:
                  </span>
                  <span className="text-xs text-gray-700 dark:text-gray-300">
                    {formatDate(notification.validUntil)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Attachments */}
        {attachments.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FileText className="h-4 w-4" /> 
              {t('notifications.attachments', 'Attachments')} ({attachments.length})
            </h4>
            <div className="space-y-2">
              {attachments.map((attachment, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-gray-700 rounded text-gray-400">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {attachment.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {attachment.mimetype} • {Math.round(attachment.size / 1024)} KB
                      </p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleDownloadAttachment(attachment)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Target Details */}
        {(targetClasses.length > 0 || targetUsers.length > 0) && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('notifications.targetDetails', 'Target Details')}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {targetClasses.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <h5 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                    {t('notifications.targetClasses', 'Target Classes')} ({targetClasses.length})
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {targetClasses.slice(0, 5).map((cls, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {getBilingual(cls.name)} {cls.section && `- ${cls.section}`}
                      </Badge>
                    ))}
                    {targetClasses.length > 5 && (
                      <Badge variant="outline" className="text-xs">
                        +{targetClasses.length - 5} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}
              
              {targetUsers.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <h5 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                    {t('notifications.targetUsers', 'Target Users')} ({targetUsers.length})
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {targetUsers.slice(0, 5).map((user, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {getBilingual(user.name)}
                      </Badge>
                    ))}
                    {targetUsers.length > 5 && (
                      <Badge variant="outline" className="text-xs">
                        +{targetUsers.length - 5} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </BaseModal>
  );
};

export default NotificationDetailModal;