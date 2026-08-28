import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@maincomponents/components/ui/badge';
import { Button } from '@maincomponents/components/ui/button';
import BaseTable from './BaseTable';
import {
  Calendar,
  Clock,
  Eye,
  Trash2,
  MoreVertical,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock4,
  FileText,
  X
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@maincomponents/components/ui/dropdown-menu';

const MyLeavesTable = ({
  data = [],
  onView,
  onEdit,
  onDelete,
  onApply,
  onCancel,
  showPagination = true,
  isRTL = false,
  currentLanguage = 'en',
  searchTerm = '',
  onSearchChange = () => {},
  filters = {},
  onFilterChange = () => {},
  pageSize = 10,
  currentPage = 1,
  onPageChange = () => {},
  onPageSizeChange = () => {},
  dynamicFilters = {},
  
  totalRecords = 0,
  totalPages = 0,
  isServerPagination = true,
  isLoading = false, // Added isLoading prop
}) => {
  const { t } = useTranslation();

  const columns = [
    { key: 'index', label: '#', width: 'w-12', align: 'center' },
    { key: 'leave', label: 'leave.form.leaveType', width: 'min-w-[150px]', align: isRTL ? 'right' : 'left' },
    { key: 'period', label: 'leave.form.dates', width: 'min-w-[140px]', align: 'center' },
    { key: 'duration', label: 'leave.form.duration', width: 'min-w-[100px]', align: 'center' },
    { key: 'status', label: 'leave.form.status', width: 'min-w-[120px]', align: 'center' },
    { key: 'actions', label: 'common.actions', width: 'w-20', align: 'center' }
  ];

  const colors = {
    primary: 'from-teal-500 to-teal-600',
    gradient: 'bg-gradient-to-r from-teal-500 to-teal-600',
    badge: 'bg-gradient-to-r from-teal-500 to-teal-600'
  };

  const emptyState = {
    icon: Calendar,
    title: 'leave.noLeavesFound',
    description: 'leave.noLeavesDesc'
  };

  const filterOptions = useMemo(() => {
    const options = {
      status: ['all', 'pending', 'approved', 'rejected'],
      leaveType: ['all', 'sick', 'casual', 'annual', 'unpaid', 'other']
    };

    if (Object.keys(dynamicFilters).length > 0) {
      return { ...options, ...dynamicFilters };
    }

    return options;
  }, [dynamicFilters]);

  const filterConfig = [
    {
      key: 'status',
      label: 'common.status',
      options: filterOptions.status || ['all', 'pending', 'approved', 'rejected']
    },
    {
      key: 'leaveType',
      label: 'leave.form.leaveType',
      options: filterOptions.leaveType || ['all', 'sick', 'casual', 'annual', 'unpaid', 'other']
    }
  ];

  const getOptionLabel = (filterKey, option) => {
    if (option === 'all') return t('common.all');

    const translationMap = {
      'status': {
        'pending': t('leave.status.pending'),
        'approved': t('leave.status.approved'),
        'rejected': t('leave.status.rejected')
      },
      'leaveType': {
        'sick': t('leave.types.sick'),
        'casual': t('leave.types.casual'),
        'annual': t('leave.types.annual'),
        'unpaid': t('leave.types.unpaid'),
        'other': t('leave.types.other')
      }
    };

    return translationMap[filterKey]?.[option] || option;
  };

  const filterColors = {
    activeBg: 'bg-teal-50 dark:bg-teal-900/20',
    activeText: 'text-teal-700 dark:text-teal-300',
    activeBorder: 'border-teal-200 dark:border-teal-700',
    badge: 'bg-teal-500'
  };

  const getStatusColor = (status) => {
    const statusColors = {
      approved: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300',
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300',
      rejected: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300'
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      approved: CheckCircle,
      pending: Clock4,
      rejected: XCircle
    };
    return iconMap[status] || AlertCircle;
  };

  const getLeaveTypeColor = (type) => {
    const typeColors = {
      sick: 'bg-red-50 text-red-700 border-red-200',
      casual: 'bg-blue-50 text-blue-700 border-blue-200',
      annual: 'bg-green-50 text-green-700 border-green-200',
      unpaid: 'bg-gray-50 text-gray-700 border-gray-200',
      other: 'bg-purple-50 text-purple-700 border-purple-200'
    };
    return typeColors[type] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  const getLeaveTypeIcon = (type) => {
    const iconMap = {
      sick: FileText,
      casual: Clock,
      annual: Calendar,
      unpaid: X,
      other: AlertCircle
    };
    return iconMap[type] || FileText;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleDateString(currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return dateString;
    }
  };

  const getLeaveTypeLabel = (leave) => {
    if (!leave.leaveType) return t('leave.types.other');

    if (typeof leave.leaveType === 'string') {
      return t(`leave.types.${leave.leaveType}`) || leave.leaveType;
    }

    return leave.leaveTypeDisplay || leave.leaveType[currentLanguage] || leave.leaveType.en || t('leave.types.other');
  };

  const renderCell = (item, column, index) => {
    const actualIndex = isServerPagination 
      ? (currentPage - 1) * pageSize + index + 1 
      : index + 1;

    switch (column.key) {
      case 'index':
        return (
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {actualIndex}
          </span>
        );

      case 'leave':
        const leaveTypeKey = item.leaveType?.en || item.leaveType;
        const LeaveTypeIcon = getLeaveTypeIcon(leaveTypeKey);
        
        return (
          <div className={`space-y-1 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <LeaveTypeIcon className="w-4 h-4 text-teal-500" />
              <Badge 
                variant="outline" 
                className={`text-xs font-medium ${getLeaveTypeColor(leaveTypeKey)}`}
              >
                {getLeaveTypeLabel(item)}
              </Badge>
            </div>
            {(item.reasonDisplay || item.reason) && (
              <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-[180px]">
                {item.reasonDisplay || 
                 (typeof item.reason === 'object' ? item.reason[currentLanguage] || item.reason.en : item.reason)}
              </p>
            )}
          </div>
        );

      case 'period':
        return (
          <div className="text-center space-y-1">
            <div className={`flex items-center justify-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Calendar className="w-3 h-3 text-gray-400" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {formatDate(item.startDate)}
              </span>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {isRTL ? 'إلى' : 'to'} {formatDate(item.endDate)}
            </div>
          </div>
        );

      case 'duration':
        return (
          <div className="text-center">
            <Badge 
              variant="secondary" 
              className="px-2 py-1 text-xs font-semibold bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300"
            >
              {item.totalDays} {t('common.days')}
            </Badge>
          </div>
        );

      case 'status':
        const statusText = t(`leave.status.${item.status}`);
        const StatusIcon = getStatusIcon(item.status);
        
        return (
          <Badge 
            variant="secondary" 
            className={`text-xs px-2 py-1 font-semibold border ${getStatusColor(item.status)} shadow-sm flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <StatusIcon className="w-3 h-3" />
            {statusText}
          </Badge>
        );

      case 'actions':
        return (
          <div className={`flex items-center justify-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full data-[state=open]:bg-gray-100 dark:data-[state=open]:bg-gray-700"
                >
                  <MoreVertical className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                align={isRTL ? "start" : "end"}
                className="w-48 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl"
                style={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                <DropdownMenuItem 
                  onClick={() => onView && onView(item)}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-teal-50 dark:hover:bg-teal-900/30 text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  {t('common.view')}
                </DropdownMenuItem>
                
                {item.status === 'pending' && (
                  <>
                    <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                    <DropdownMenuItem 
                      onClick={() => onCancel && onCancel(item)}
                      className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/30 text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
                    >
                      <X className="h-4 w-4" />
                      {t('leave.actions.cancel')}
                    </DropdownMenuItem>
                  </>
                )}
                
                <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                
                <DropdownMenuItem 
                  onClick={() => onDelete && onDelete(item._id || item.id)}
                  className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  {t('common.delete')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );

      default:
        return (
          <span className={`text-sm text-gray-700 dark:text-gray-300 ${isRTL ? 'text-right' : 'text-left'}`}>
            {item[column.key]}
          </span>
        );
    }
  };

  return (
    <BaseTable
      data={data}
      columns={columns}
      renderCell={renderCell}
      type="my-leaves"
      title="leave.myLeaves"
      colors={colors}
      emptyState={emptyState}
      isRTL={isRTL}
      currentLanguage={currentLanguage}
      searchTerm={searchTerm}
      onSearchChange={onSearchChange}
      filters={filters}
      onFilterChange={onFilterChange}
      showSearch={true}
      showFilters={true}
      showPagination={showPagination}
      pageSize={pageSize}
      currentPage={currentPage}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      filterConfig={filterConfig}
      getOptionLabel={getOptionLabel}
      filterColors={filterColors}
      totalRecords={isServerPagination ? totalRecords : data.length}
      totalPages={isServerPagination ? totalPages : Math.ceil(data.length / pageSize)}
      isServerPagination={isServerPagination}
      isLoading={isLoading} // Passed to BaseTable
    />
  );
};

export default MyLeavesTable;