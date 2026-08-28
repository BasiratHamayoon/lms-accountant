// ViewReportModal.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import BaseViewModal from './BaseViewModal';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Separator } from '../../components/ui/separator';
import { Skeleton } from '../../components/ui/skeleton';
import {
  FileText,
  DollarSign,
  Calendar,
  TrendingUp,
  TrendingDown,
  BarChart,
  Download,
  Printer,
  Share2,
  Users,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Clock,
  FileBarChart
} from 'lucide-react';

const ViewReportModalSkeleton = ({ isRTL }) => {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
        <CardContent className="p-6">
          <div className={`flex items-start justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="flex-1 space-y-4">
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-7 w-56" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <div className={`flex flex-wrap gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
            <Skeleton className="h-20 w-20 rounded-lg flex-shrink-0" />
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
            <div className="space-y-6">
              {[1, 2, 3, 4].slice(0, i === 3 ? 2 : 4).map((j) => (
                <div key={j}>
                  {j > 1 && <Separator className="my-4" />}
                  <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-6 w-40" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

const ViewReportModal = ({
  isOpen,
  onClose,
  data,
  isLoading = false,
  isRTL = false,
  currentLanguage = 'en',
  onDownload,
  onPrint,
  onShare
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

  const getReportTypeConfig = (type) => {
    const typeMap = {
      financial: {
        label: 'reports.reportTypes.financial',
        color: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300',
        icon: DollarSign
      },
      performance: {
        label: 'reports.reportTypes.performance',
        color: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300',
        icon: TrendingUp
      },
      analytical: {
        label: 'reports.reportTypes.analytical',
        color: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/40 dark:text-purple-300',
        icon: BarChart
      },
      summary: {
        label: 'reports.reportTypes.summary',
        color: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300',
        icon: FileText
      },
      comparative: {
        label: 'reports.reportTypes.comparative',
        color: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-300',
        icon: TrendingUp
      },
      trend: {
        label: 'reports.reportTypes.trend',
        color: 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/40 dark:text-teal-300',
        icon: TrendingUp
      }
    };
    return typeMap[type] || typeMap['financial'];
  };

  const getPeriodConfig = (period) => {
    const periodMap = {
      daily: { label: 'reports.periods.daily', color: 'bg-blue-50 text-blue-700 border-blue-200' },
      weekly: { label: 'reports.periods.weekly', color: 'bg-green-50 text-green-700 border-green-200' },
      monthly: { label: 'reports.periods.monthly', color: 'bg-purple-50 text-purple-700 border-purple-200' },
      quarterly: { label: 'reports.periods.quarterly', color: 'bg-amber-50 text-amber-700 border-amber-200' },
      yearly: { label: 'reports.periods.yearly', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
      custom: { label: 'reports.periods.custom', color: 'bg-gray-50 text-gray-700 border-gray-200' }
    };
    return periodMap[period] || periodMap['monthly'];
  };

  const getStatusColor = (status) => {
    const statusColors = {
      completed: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300',
      processing: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300',
      failed: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300'
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusIcon = (status) => {
    return status === 'completed' ? CheckCircle : AlertCircle;
  };

  const renderContent = () => {
    if (isLoading) {
      return <ViewReportModalSkeleton isRTL={isRTL} />;
    }

    if (!data) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto">
              <FileBarChart className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-muted-foreground font-medium">
              {t('reports.messages.noData', 'No report data available')}
            </p>
          </div>
        </div>
      );
    }

    const reportTypeConfig = getReportTypeConfig(data.reportType);
    const periodConfig = getPeriodConfig(data.period);
    const statusConfig = getStatusColor(data.status);
    const ReportTypeIcon = reportTypeConfig.icon;
    const StatusIcon = getStatusIcon(data.status);

    const sections = [
      {
        title: 'reports.basicInfo',
        icon: FileText,
        color: 'text-blue-600',
        fields: [
          { key: 'title', label: 'reports.form.title', icon: FileText },
          { key: 'type', label: 'reports.form.type', icon: ReportTypeIcon },
          { key: 'period', label: 'reports.form.period', icon: Calendar },
          { key: 'status', label: 'common.status', icon: StatusIcon }
        ]
      },
      {
        title: 'reports.stats',
        icon: BarChart,
        color: 'text-green-600',
        fields: [
          { key: 'feeCollection', label: 'reports.totalFeeCollection', icon: DollarSign },
          { key: 'totalExpenses', label: 'reports.totalExpenses', icon: CreditCard },
          { key: 'netBalance', label: 'reports.netBalance', icon: TrendingUp },
          { key: 'collectionRate', label: 'reports.collectionRate', icon: TrendingUp }
        ]
      },
      {
        title: 'reports.metadata',
        icon: FileBarChart,
        color: 'text-purple-600',
        fields: [
          { key: 'generatedBy', label: 'reports.generatedBy', icon: Users },
          { key: 'generatedAt', label: 'reports.generatedAt', icon: Clock }
        ]
      }
    ];

    return (
      <>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
          <CardContent className="p-6">
            <div className={`flex flex-col gap-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div
                className={`flex items-start justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <div className="flex-1">
                  <div
                    className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {data.title}
                    </h2>
                    <Badge
                      className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${reportTypeConfig.color} ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <ReportTypeIcon className="w-3 h-3" />
                      {t(reportTypeConfig.label)}
                    </Badge>
                  </div>

                  <p className={`text-gray-600 dark:text-gray-400 mb-4 ${isRTL ? 'text-right' : ''}`}>
                    {data.description}
                  </p>

                  <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Badge
                      variant="outline"
                      className={`${periodConfig.color} ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      {t(periodConfig.label)}
                    </Badge>

                    <Badge
                      className={`flex items-center gap-1 ${statusConfig} ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {t(`reports.status.${data.status}`)}
                    </Badge>

                    <div
                      className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <Calendar className="h-4 w-4 text-amber-500" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {formatDate(data.generatedAt)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm flex-shrink-0">
                  <FileBarChart className="w-12 h-12 text-amber-600" />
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
              <div className="space-y-6">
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
                        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                          {t(field.label)}
                        </h4>

                        {field.key === 'title' ? (
                          <p className="text-gray-900 dark:text-white font-medium">
                            {data.title}
                          </p>
                        ) : field.key === 'type' ? (
                          <Badge
                            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${reportTypeConfig.color}`}
                          >
                            <ReportTypeIcon className="w-3 h-3" />
                            {t(reportTypeConfig.label)}
                          </Badge>
                        ) : field.key === 'period' ? (
                          <Badge variant="outline" className={periodConfig.color}>
                            {t(periodConfig.label)}
                          </Badge>
                        ) : field.key === 'status' ? (
                          <Badge
                            className={`inline-flex items-center gap-1 px-2 py-1 ${statusConfig}`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {t(`reports.status.${data.status}`)}
                          </Badge>
                        ) : field.key === 'feeCollection' ? (
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {formatCurrency(data.totalFee || 0)}
                          </p>
                        ) : field.key === 'totalExpenses' ? (
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {formatCurrency(data.totalExpense || 0)}
                          </p>
                        ) : field.key === 'netBalance' ? (
                          <div className="space-y-1">
                            <p
                              className={`text-2xl font-bold ${
                                data.netBalance >= 0 ? 'text-green-600' : 'text-red-600'
                              }`}
                            >
                              {formatCurrency(data.netBalance || 0)}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {t('reports.profitLoss')}
                            </p>
                          </div>
                        ) : field.key === 'collectionRate' ? (
                          <div className="space-y-1">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                              {data.collectionRate || 0}%
                            </p>
                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                              <div
                                className="bg-green-600 h-2 rounded-full"
                                style={{
                                  width: `${Math.min(data.collectionRate || 0, 100)}%`
                                }}
                              />
                            </div>
                          </div>
                        ) : field.key === 'generatedBy' ? (
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center text-white text-sm font-bold">
                              {data.generatedBy?.charAt(0) || 'A'}
                            </div>
                            <p className="text-gray-900 dark:text-white font-medium">
                              {data.generatedBy}
                            </p>
                          </div>
                        ) : field.key === 'generatedAt' ? (
                          <p className="text-gray-900 dark:text-white font-medium">
                            {formatDate(data.generatedAt)}
                          </p>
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

        {data.keyFindings && data.keyFindings.length > 0 && (
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle
                className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <BarChart className="h-5 w-5 text-green-600" />
                {isRTL ? 'النتائج الرئيسية' : 'Key Findings'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {data.keyFindings.map((finding, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{finding}</span>
                  </li>
                ))}
              </ul>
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
      type="report"
      title={isRTL ? 'تفاصيل التقرير' : 'Report Details'}
      description={isRTL ? 'عرض معلومات التقرير الكاملة' : 'View complete report information'}
      gradient="from-amber-500 to-amber-600"
      isRTL={isRTL}
      currentLanguage={currentLanguage}
      showEditButton={false}
      showEmailButton={false}
      showDeleteButton={false}
      customButtons={[
        {
          label: isRTL ? 'تحميل' : 'Download',
          variant: 'outline',
          className:
            'border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30',
          onClick: () => onDownload && onDownload(data),
          icon: Download
        },
        {
          label: isRTL ? 'طباعة' : 'Print',
          variant: 'outline',
          className:
            'border-green-200 dark:border-green-700 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30',
          onClick: () => onPrint && onPrint(data),
          icon: Printer
        },
        {
          label: isRTL ? 'مشاركة' : 'Share',
          variant: 'outline',
          className:
            'border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30',
          onClick: () => onShare && onShare(data),
          icon: Share2
        }
      ]}
    >
      {renderContent()}
    </BaseViewModal>
  );
};

export default ViewReportModal;