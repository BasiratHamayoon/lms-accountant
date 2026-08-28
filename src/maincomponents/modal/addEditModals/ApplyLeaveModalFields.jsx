import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  Calendar,
  Clock,
  FileText,
  Upload,
  AlertCircle,
  Languages,
  Globe
} from 'lucide-react';
import { Switch } from '../../components/ui/switch';
import { Badge } from '../../components/ui/badge';

const ApplyLeaveModalFields = ({ 
  formData, 
  handleChange, 
  isRTL = false,
  teacherQuota = null,
  enableMultiLanguage = true,
  currentLanguage = 'en'
}) => {
  const { t, i18n } = useTranslation();
  const [inputMode, setInputMode] = useState('single');
  const [attachments, setAttachments] = useState(formData.attachments || []);

  const toggleInputMode = () => {
    setInputMode(inputMode === 'single' ? 'dual' : 'single');
  };

  const leaveTypes = [
    { value: 'sick', label: t('leave.types.sick') },
    { value: 'casual', label: t('leave.types.casual') },
    { value: 'annual', label: t('leave.types.annual') },
    { value: 'unpaid', label: t('leave.types.unpaid') },
    { value: 'other', label: t('leave.types.other') }
  ];

  const handleReasonChange = (lang, value) => {
    const updatedReason = {
      ...formData.reason,
      [lang]: value
    };
    handleChange('reason', updatedReason);
  };

  const getReasonValue = (lang) => {
    if (typeof formData.reason === 'string') {
      return lang === currentLanguage ? formData.reason : '';
    }
    return formData.reason?.[lang] || '';
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newAttachments = files.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type,
      file: file
    }));
    
    const updatedAttachments = [...attachments, ...newAttachments];
    setAttachments(updatedAttachments);
    handleChange('attachments', updatedAttachments);
  };

  const removeAttachment = (index) => {
    const newAttachments = attachments.filter((_, i) => i !== index);
    setAttachments(newAttachments);
    handleChange('attachments', newAttachments);
  };

  const calculateDays = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    
    if (start > end) return 0;
    
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    return diffDays;
  };

  const getQuotaInfo = (leaveType) => {
    if (!teacherQuota || !leaveType) return null;
    
    const quota = teacherQuota.quotas[leaveType];
    if (!quota) return null;
    
    const available = quota.total - quota.used - quota.pending;
    return {
      total: quota.total,
      used: quota.used,
      pending: quota.pending,
      available: available
    };
  };

  const quotaInfo = getQuotaInfo(formData.leaveType);
  const totalDays = calculateDays();

  const getTranslation = (key, lang = null) => {
    if (lang) {
      return i18n.getFixedT(lang)(key);
    }
    return t(key);
  };

  // Single language field renderers
  const renderLeaveTypeField = () => (
    <div className="space-y-2">
      <Label>{t('leave.form.leaveType')}</Label>
      <div className="relative">
        <FileText className={`absolute top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 z-10 ${
          currentLanguage === 'ar' ? 'right-3' : 'left-3'
        }`} />
        <Select 
          value={formData.leaveType || ''} 
          onValueChange={(value) => handleChange('leaveType', value)}
        >
          <SelectTrigger className={currentLanguage === 'ar' ? 'pr-10' : 'pl-10'}>
            <SelectValue placeholder={t('leave.form.selectLeaveType')} />
          </SelectTrigger>
          <SelectContent>
            {leaveTypes.map(option => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const renderDateField = (fieldName, labelKey) => (
    <div className="space-y-2">
      <Label>{t(labelKey)}</Label>
      <div className="relative">
        <Calendar className={`absolute top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 ${
          currentLanguage === 'ar' ? 'right-3' : 'left-3'
        }`} />
        <Input
          type="date"
          value={formData[fieldName] || ''}
          onChange={(e) => handleChange(fieldName, e.target.value)}
          className={currentLanguage === 'ar' ? 'pr-10' : 'pl-10'}
          min={fieldName === 'endDate' ? formData.startDate : undefined}
        />
      </div>
    </div>
  );

  const renderReasonField = (lang = null) => {
    const language = lang || currentLanguage;
    const isArabic = language === 'ar';
    
    return (
      <div className="space-y-2">
        <Label className="flex items-center justify-between">
          {inputMode === 'dual' ? (
            isArabic ? (
              <>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  {t('common.arabic')}
                </span>
                <span>{getTranslation('leave.form.reason', language)}</span>
              </>
            ) : (
              <>
                <span>{getTranslation('leave.form.reason', language)}</span>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {t('common.english')}
                </span>
              </>
            )
          ) : (
            <span>{t('leave.form.reason')}</span>
          )}
        </Label>
        <div className="relative">
          <FileText className={`absolute top-3 w-4 h-4 text-gray-400 ${
            isArabic ? 'right-3' : 'left-3'
          }`} />
          <Textarea
            value={getReasonValue(language)}
            onChange={(e) => handleReasonChange(language, e.target.value)}
            placeholder={inputMode === 'dual' 
              ? `${getTranslation('leave.form.reason', language)} (${isArabic ? t('common.arabic') : t('common.english')})`
              : t('leave.form.reasonPlaceholder')
            }
            dir={isArabic ? 'rtl' : 'ltr'}
            className={`min-h-[100px] ${isArabic ? 'pr-10' : 'pl-10'}`}
          />
        </div>
      </div>
    );
  };

  const renderAttachmentsField = () => (
    <div className="space-y-2">
      <Label>{t('leave.form.attachments')}</Label>
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
        <input
          type="file"
          id="attachments"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
        <label
          htmlFor="attachments"
          className="cursor-pointer flex flex-col items-center gap-2"
        >
          <Upload className="w-8 h-8 text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {t('leave.form.uploadFiles')}
          </span>
          <span className="text-xs text-gray-500">
            {t('leave.form.fileTypes')}
          </span>
        </label>
      </div>
      
      {attachments.length > 0 && (
        <div className="space-y-2 mt-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t('leave.form.attachedFiles')}
          </h4>
          <div className="space-y-2">
            {attachments.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{file.name}</p>
                    <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeAttachment(index)}
                  className="text-red-500 hover:text-red-700 text-xl font-bold"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Language Mode Toggle */}
      {enableMultiLanguage && (
        <div className="p-5 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-teal-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg">
                <Languages className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {t('common.inputLanguage')}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {inputMode === 'dual' 
                    ? t('common.bothLanguagesDesc')
                    : currentLanguage === 'ar'
                    ? t('common.arabicOnlyDesc')
                    : t('common.englishOnlyDesc')
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{t('common.single')}</span>
              <Switch
                checked={inputMode === 'dual'}
                onCheckedChange={toggleInputMode}
                className="data-[state=checked]:bg-teal-600"
              />
              <span className="text-sm text-gray-500">{t('common.dual')}</span>
            </div>
          </div>
        </div>
      )}

      {/* Single Language Mode */}
      {inputMode === 'single' ? (
        <>
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
              <div className="w-1 h-5 bg-gradient-to-b from-teal-500 to-teal-600 rounded-full" />
              {t('leave.basicInfo')}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {renderLeaveTypeField()}
              {renderDateField('startDate', 'leave.form.startDate')}
              {renderDateField('endDate', 'leave.form.endDate')}
            </div>
          </div>

          {/* Days Calculation */}
          {totalDays > 0 && (
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg border border-teal-100 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500 rounded-lg">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {t('leave.form.totalDays')}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(formData.startDate)} - {formatDate(formData.endDate)}
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                    {totalDays}
                  </div>
                  <div className="text-xs text-gray-500">
                    {t('common.days')}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quota Information */}
          {quotaInfo && formData.leaveType && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg border border-blue-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900 dark:text-white">
                  {t('leave.quota.availableQuota')}
                </h4>
                <Badge 
                  variant={quotaInfo.available >= totalDays ? "default" : "destructive"}
                  className={quotaInfo.available >= totalDays ? "bg-green-500" : "bg-red-500"}
                >
                  {quotaInfo.available} {t('common.days')} {t('leave.quota.available')}
                </Badge>
              </div>
              
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.totalQuota')}</div>
                  <div className="font-bold text-gray-900 dark:text-white">{quotaInfo.total}</div>
                </div>
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.usedQuota')}</div>
                  <div className="font-bold text-red-500">{quotaInfo.used}</div>
                </div>
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.pendingQuota')}</div>
                  <div className="font-bold text-yellow-500">{quotaInfo.pending}</div>
                </div>
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.remaining')}</div>
                  <div className={`font-bold ${quotaInfo.available > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {quotaInfo.available}
                  </div>
                </div>
              </div>
              
              {totalDays > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {t('leave.form.requestedDays')}: {totalDays}
                    </span>
                    <span className={`text-sm font-medium ${
                      quotaInfo.available >= totalDays ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {quotaInfo.available >= totalDays ? t('leave.quota.sufficient') : t('leave.quota.insufficient')}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        totalDays <= quotaInfo.available ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min((totalDays / quotaInfo.total) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Details Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
              <div className="w-1 h-5 bg-gradient-to-b from-teal-500 to-teal-600 rounded-full" />
              {t('leave.form.details')}
            </h3>
            
            <div className="space-y-4">
              {renderReasonField()}
              {renderAttachmentsField()}
            </div>
          </div>
        </>
      ) : (
        /* Dual Language Mode */
        <>
          {/* English Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <div className="w-1 h-5 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
              {t('common.english')} {t('leave.basicInfo')}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {renderLeaveTypeField()}
              {renderDateField('startDate', 'leave.form.startDate')}
              {renderDateField('endDate', 'leave.form.endDate')}
            </div>
          </div>

          {/* Days Calculation (shown once) */}
          {totalDays > 0 && (
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg border border-teal-100 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500 rounded-lg">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {t('leave.form.totalDays')}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(formData.startDate)} - {formatDate(formData.endDate)}
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                    {totalDays}
                  </div>
                  <div className="text-xs text-gray-500">
                    {t('common.days')}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quota Information (shown once) */}
          {quotaInfo && formData.leaveType && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg border border-blue-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900 dark:text-white">
                  {t('leave.quota.availableQuota')}
                </h4>
                <Badge 
                  variant={quotaInfo.available >= totalDays ? "default" : "destructive"}
                  className={quotaInfo.available >= totalDays ? "bg-green-500" : "bg-red-500"}
                >
                  {quotaInfo.available} {t('common.days')} {t('leave.quota.available')}
                </Badge>
              </div>
              
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.totalQuota')}</div>
                  <div className="font-bold text-gray-900 dark:text-white">{quotaInfo.total}</div>
                </div>
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.usedQuota')}</div>
                  <div className="font-bold text-red-500">{quotaInfo.used}</div>
                </div>
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.pendingQuota')}</div>
                  <div className="font-bold text-yellow-500">{quotaInfo.pending}</div>
                </div>
                <div className="p-2 bg-white dark:bg-gray-700 rounded">
                  <div className="text-xs text-gray-500">{t('leave.quota.remaining')}</div>
                  <div className={`font-bold ${quotaInfo.available > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {quotaInfo.available}
                  </div>
                </div>
              </div>
              
              {totalDays > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {t('leave.form.requestedDays')}: {totalDays}
                    </span>
                    <span className={`text-sm font-medium ${
                      quotaInfo.available >= totalDays ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {quotaInfo.available >= totalDays ? t('leave.quota.sufficient') : t('leave.quota.insufficient')}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        totalDays <= quotaInfo.available ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min((totalDays / quotaInfo.total) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* English Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <div className="w-1 h-5 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
              {t('common.english')} {t('leave.form.details')}
            </h3>
            
            {renderReasonField('en')}
          </div>

          {/* Arabic Section */}
          <div className="border-t-2 border-gray-200 dark:border-gray-700 pt-8 mt-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-green-600 dark:text-green-400">
                <div className="w-1 h-5 bg-gradient-to-b from-green-500 to-green-600 rounded-full" />
                {t('common.arabic')} {t('leave.form.details')}
              </h3>
              
              {renderReasonField('ar')}
            </div>
          </div>

          {/* Attachments (shown once at the end) */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
              <div className="w-1 h-5 bg-gradient-to-b from-teal-500 to-teal-600 rounded-full" />
              {t('leave.form.attachments')}
            </h3>
            
            {renderAttachmentsField()}
          </div>
        </>
      )}
    </div>
  );
};

// Helper function
const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export default ApplyLeaveModalFields;