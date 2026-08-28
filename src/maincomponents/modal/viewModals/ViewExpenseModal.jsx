// ViewExpenseModal.jsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import BaseViewModal from './BaseViewModal';
import { Avatar, AvatarFallback } from '@maincomponents/components/ui/avatar';
import { Badge } from '@maincomponents/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@maincomponents/components/ui/card';
import { Separator } from '@maincomponents/components/ui/separator';
import { Skeleton } from '@maincomponents/components/ui/skeleton';
import { Button } from '@maincomponents/components/ui/button';
import {
  FileText, DollarSign, Calendar, CreditCard, Building,
  CheckCircle, XCircle, Clock, Receipt, Tag, User,
  Download, Image as ImageIcon, File, ExternalLink, ZoomIn
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from '@maincomponents/components/ui/dialog';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const ViewExpenseModalSkeleton = ({ isRTL }) => {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20">
        <CardContent className="p-6">
          <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Skeleton className="h-24 w-24 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-3 pt-1">
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-7 w-48" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton className="h-5 w-64" />
              <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-32" />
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
              {[1, 2, 3].map((j) => (
                <div key={j}>
                  {j > 1 && <Separator className="my-4" />}
                  <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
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
            <Skeleton className="h-5 w-52" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-40 w-full rounded-lg mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-5 w-36" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const ViewExpenseModal = ({
  isOpen,
  onClose,
  data,
  isLoading = false,
  isRTL = false,
  currentLanguage = 'en',
  onEdit,
  onDelete
}) => {
  const { t } = useTranslation();
  const [isImagePreviewOpen, setIsImagePreviewOpen] = useState(false);

  const getFileUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('blob:')) return path;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${API_BASE_URL}/${cleanPath}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(
      currentLanguage === 'ar' ? 'ar-SA' : 'en-US',
      { year: 'numeric', month: 'long', day: 'numeric' }
    );
  };

  const formatCurrency = (amount) => {
    return `$${amount?.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    })}`;
  };

  const getStatusConfig = (status) => {
    const statusMap = {
      pending: {
        label: 'expense.status.pending',
        color:
          'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800',
        icon: Clock
      },
      approved: {
        label: 'expense.status.approved',
        color:
          'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800',
        icon: CheckCircle
      },
      rejected: {
        label: 'expense.status.rejected',
        color:
          'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800',
        icon: XCircle
      },
      recorded: {
        label: 'expense.status.recorded',
        color:
          'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800',
        icon: Receipt
      }
    };
    return statusMap[status] || statusMap['pending'];
  };

  const isImageFile = (mimetype) => mimetype?.startsWith('image/');

  const formatFileSize = (bytes) => {
    if (!bytes) return '-';
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  };

  const handleDownload = async (file) => {
    if (!file?.path) return;
    const url = getFileUrl(file.path);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('File download failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = file.name || 'receipt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      window.open(url, '_blank');
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return <ViewExpenseModalSkeleton isRTL={isRTL} />;
    }

    if (!data) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-muted-foreground font-medium">
              {t('expense.messages.noData', 'No expense data available')}
            </p>
          </div>
        </div>
      );
    }

    const statusConfig = getStatusConfig(data.status);
    const StatusIcon = statusConfig.icon;

    const getTitle = () => {
      if (typeof data.title === 'object') {
        return currentLanguage === 'ar' ? data.title.ar : data.title.en;
      }
      return data.title;
    };

    const getDescription = () => {
      if (typeof data.description === 'object') {
        return currentLanguage === 'ar' ? data.description.ar : data.description.en;
      }
      return data.description;
    };

    const getSubcategory = () => {
      if (typeof data.subcategory === 'object') {
        return currentLanguage === 'ar' ? data.subcategory.ar : data.subcategory.en;
      }
      return data.subcategory;
    };

    const getDepartmentName = () => {
      if (data.department && typeof data.department.name === 'object') {
        return currentLanguage === 'ar'
          ? data.department.name.ar
          : data.department.name.en;
      }
      return data.department?.name || '-';
    };

    const sections = [
      {
        title: 'expense.basicInfo',
        icon: FileText,
        color: 'text-blue-600',
        fields: [
          { key: 'title', label: 'expense.title', value: getTitle() },
          { key: 'description', label: 'expense.description', value: getDescription() },
          { key: 'amount', label: 'expense.amount', value: formatCurrency(data.amount) },
          { key: 'date', label: 'expense.date', value: formatDate(data.date) },
          {
            key: 'category',
            label: 'expense.category',
            value: t(`expense.categories.${data.category}`)
          },
          { key: 'subcategory', label: 'expense.subcategory', value: getSubcategory() }
        ]
      },
      {
        title: 'expense.paymentInfo',
        icon: CreditCard,
        color: 'text-green-600',
        fields: [
          {
            key: 'paymentMethod',
            label: 'expense.paymentMethod',
            value: t(`expense.paymentMethods.${data.paymentMethod}`)
          },
          {
            key: 'transactionId',
            label: 'expense.payment.transactionId',
            value: data.paymentDetails?.transactionId || '-'
          },
          {
            key: 'bankName',
            label: 'expense.payment.bankName',
            value: data.paymentDetails?.bankName || '-'
          }
        ]
      },
      {
        title: 'expense.additionalInfo',
        icon: Building,
        color: 'text-purple-600',
        fields: [
          { key: 'department', label: 'expense.department', value: getDepartmentName() },
          {
            key: 'submittedBy',
            label: 'expense.submittedBy',
            value: data.submittedBy?.name || '-'
          },
          {
            key: 'approvedBy',
            label: 'expense.approvedBy',
            value: data.approvedBy?.name || '-'
          },
          { key: 'status', label: 'common.status', value: t(statusConfig.label) }
        ]
      }
    ];

    return (
      <>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20">
          <CardContent className="p-6">
            <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Avatar className="h-24 w-24 border-4 border-white dark:border-gray-800 shadow-lg flex-shrink-0">
                <AvatarFallback className="bg-gradient-to-r from-pink-500 to-pink-600 text-white text-2xl">
                  <FileText className="h-12 w-12" />
                </AvatarFallback>
              </Avatar>
              <div className={`flex-1 ${isRTL ? 'text-right' : ''}`}>
                <div
                  className={`flex items-center gap-3 mb-2 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {data.expenseId}
                  </h2>
                  <Badge
                    className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${statusConfig.color} ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {t(statusConfig.label)}
                  </Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg">{getTitle()}</p>
                <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div
                    className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <DollarSign className="h-4 w-4" />
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(data.amount)}
                    </span>
                  </div>
                  <div
                    className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{formatDate(data.date)}</span>
                  </div>
                  <div
                    className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Building className="h-4 w-4" />
                    <span className="text-sm">{getDepartmentName()}</span>
                  </div>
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
                <section.icon className={`h-5 w-5 ${section.color} flex-shrink-0`} />
                {t(section.title)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {section.fields.map((field, fieldIndex) => {
                  if (
                    !field.value &&
                    field.value !== 0 &&
                    field.key !== 'description'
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
                          {field.key === 'amount' && (
                            <DollarSign className="h-4 w-4 text-gray-500" />
                          )}
                          {field.key === 'date' && (
                            <Calendar className="h-4 w-4 text-gray-500" />
                          )}
                          {(field.key === 'category' ||
                            field.key === 'subcategory') && (
                            <Tag className="h-4 w-4 text-gray-500" />
                          )}
                          {field.key === 'paymentMethod' && (
                            <CreditCard className="h-4 w-4 text-gray-500" />
                          )}
                          {field.key === 'department' && (
                            <Building className="h-4 w-4 text-gray-500" />
                          )}
                          {(field.key === 'submittedBy' ||
                            field.key === 'approvedBy') && (
                            <User className="h-4 w-4 text-gray-500" />
                          )}
                          {field.key === 'status' && (
                            <StatusIcon className="h-4 w-4 text-gray-500" />
                          )}
                          {(field.key === 'title' ||
                            field.key === 'description' ||
                            ![
                              'amount',
                              'date',
                              'category',
                              'subcategory',
                              'paymentMethod',
                              'department',
                              'submittedBy',
                              'approvedBy',
                              'status',
                              'title',
                              'description'
                            ].includes(field.key)) && (
                            <FileText className="h-4 w-4 text-gray-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                            {t(field.label)}
                          </h4>
                          {field.key === 'status' ? (
                            <Badge
                              className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${statusConfig.color}`}
                            >
                              <StatusIcon className="w-3 h-3" />
                              {field.value}
                            </Badge>
                          ) : field.key === 'description' ? (
                            <p className="text-gray-900 dark:text-white font-medium whitespace-pre-wrap">
                              {field.value || '-'}
                            </p>
                          ) : (
                            <p className="text-gray-900 dark:text-white font-medium">
                              {field.value}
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

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle
              className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <Receipt className="h-5 w-5 text-pink-600 flex-shrink-0" />
              {isRTL ? 'الإيصال والمعلومات الإضافية' : 'Receipt & Additional Information'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.receipt?.hasReceipt && data.receipt?.file ? (
              <div className="space-y-4">
                <div className={`space-y-3 ${isRTL ? 'text-right' : ''}`}>
                  <p className="font-medium text-gray-500 dark:text-gray-400 mb-3">
                    {t('expense.receipt')}
                  </p>
                  {isImageFile(data.receipt.file.mimetype) ? (
                    <div className="space-y-3">
                      <div className="relative group rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                        <img
                          src={getFileUrl(data.receipt.file.path)}
                          alt={data.receipt.file.name}
                          className="w-full h-64 object-contain cursor-pointer hover:scale-105 transition-transform duration-200"
                          onClick={() => setIsImagePreviewOpen(true)}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src =
                              'https://via.placeholder.com/400x300?text=Image+Not+Found';
                          }}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Button
                            variant="secondary"
                            size="sm"
                            className="bg-white/90 hover:bg-white"
                            onClick={() => setIsImagePreviewOpen(true)}
                          >
                            <ZoomIn className="h-4 w-4 mr-2" />
                            {isRTL ? 'عرض بالحجم الكامل' : 'View Full Size'}
                          </Button>
                        </div>
                      </div>
                      <div
                        className={`flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg ${isRTL ? 'flex-row-reverse' : ''}`}
                      >
                        <div
                          className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                        >
                          <div className="p-2 bg-pink-100 dark:bg-pink-900/30 rounded-lg">
                            <ImageIcon className="h-5 w-5 text-pink-600" />
                          </div>
                          <div className={isRTL ? 'text-right' : ''}>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {data.receipt.file.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {formatFileSize(data.receipt.file.size)}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownload(data.receipt.file)}
                          className={isRTL ? 'mr-2' : 'ml-2'}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          {isRTL ? 'تحميل' : 'Download'}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <div
                        className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}
                      >
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <File className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className={isRTL ? 'text-right' : ''}>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {data.receipt.file.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {formatFileSize(data.receipt.file.size)} •{' '}
                            {data.receipt.file.mimetype}
                          </p>
                        </div>
                      </div>
                      <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            window.open(
                              getFileUrl(data.receipt.file.path),
                              '_blank'
                            )
                          }
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          {isRTL ? 'فتح' : 'Open'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownload(data.receipt.file)}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          {isRTL ? 'تحميل' : 'Download'}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
                <Separator />
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3">
                  <XCircle className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {isRTL ? 'لم يتم رفع إيصال' : 'No receipt uploaded'}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm mt-6">
              <div className={`space-y-3 ${isRTL ? 'text-right' : ''}`}>
                <div>
                  <p className="font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('expense.expenseId')}
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium font-mono">
                    {data.expenseId}
                  </p>
                </div>
                {data.tags && data.tags.length > 0 && (
                  <div>
                    <p className="font-medium text-gray-500 dark:text-gray-400 mb-2">
                      {t('expense.tags')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {data.tags.map((tag, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className={`space-y-3 ${isRTL ? 'text-right' : ''}`}>
                <div>
                  <p className="font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {t('expense.paymentMethod')}
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {t(`expense.paymentMethods.${data.paymentMethod}`)}
                  </p>
                </div>
                {data.academicYear && (
                  <div>
                    <p className="font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {isRTL ? 'السنة الأكاديمية' : 'Academic Year'}
                    </p>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {data.academicYear}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </>
    );
  };

  return (
    <>
      <BaseViewModal
        isOpen={isOpen}
        onClose={onClose}
        data={data}
        type="expense"
        title={isRTL ? 'تفاصيل المصروف' : 'Expense Details'}
        description={
          isRTL
            ? 'عرض معلومات المصروف الكاملة'
            : 'View complete expense information'
        }
        gradient="from-pink-500 to-pink-600"
        isRTL={isRTL}
        currentLanguage={currentLanguage}
        onEdit={onEdit}
        onEmail={null}
        onDelete={onDelete}
        showEditButton={!isLoading && !!data}
        showEmailButton={false}
        showDeleteButton={!isLoading && !!data}
      >
        {renderContent()}
      </BaseViewModal>

      {data?.receipt?.file && isImageFile(data.receipt.file.mimetype) && (
        <Dialog open={isImagePreviewOpen} onOpenChange={setIsImagePreviewOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
            <DialogHeader>
              <DialogTitle className={isRTL ? 'text-right' : ''}>
                {data.receipt.file.name}
              </DialogTitle>
              <DialogDescription className={isRTL ? 'text-right' : ''}>
                {formatFileSize(data.receipt.file.size)}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              <img
                src={getFileUrl(data.receipt.file.path)}
                alt={data.receipt.file.name}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className={`flex gap-2 mt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Button
                variant="outline"
                onClick={() => handleDownload(data.receipt.file)}
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                {isRTL ? 'تحميل الإيصال' : 'Download Receipt'}
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  window.open(getFileUrl(data.receipt.file.path), '_blank')
                }
                className="flex-1"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                {isRTL ? 'فتح في نافذة جديدة' : 'Open in New Tab'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default ViewExpenseModal;