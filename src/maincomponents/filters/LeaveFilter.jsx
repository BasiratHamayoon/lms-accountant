// src/maincomponents/filters/LeaveFilter.jsx
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import BaseFilter from './BaseFilter';

const LeaveFilter = ({
  data = [],
  filters = {},
  onFilterChange,
  onSearchChange,
  searchTerm = '',
  isRTL = false,
  showSearch = true,
  showFilters = true,
  dynamicFilters = {},
  isQuota = false,
  isStudentLeaves = false
}) => {
  const { t } = useTranslation();

  // Get dynamic filter options
  const filterOptions = useMemo(() => {
    const options = {
      status: [],
      leaveType: [],
      month: [],
      year: [],
      className: [],
      userRole: [],
      academicYear: []
    };

    // If dynamicFilters are provided, use them
    if (Object.keys(dynamicFilters).length > 0) {
      return dynamicFilters;
    }

    if (data.length > 0) {
      if (isQuota) {
        // For leave quota
        const uniqueRoles = [...new Set(data.map(item => item.userRole).filter(Boolean))];
        options.userRole = ['all', ...uniqueRoles];
        
        const uniqueYears = [...new Set(data.map(item => item.academicYear).filter(Boolean))];
        options.academicYear = ['all', ...uniqueYears];
      } else if (isStudentLeaves) {
        // For student leaves
        const uniqueClasses = [...new Set(data.map(item => item.className).filter(Boolean))];
        options.className = ['all', ...uniqueClasses];
        
        const uniqueMonths = [...new Set(data.map(item => {
          if (item.startDate) {
            return new Date(item.startDate).getMonth() + 1;
          }
          return null;
        }).filter(Boolean))];
        options.month = ['all', ...uniqueMonths.sort((a, b) => a - b)];
      } else {
        // For teacher's own leaves
        const uniqueMonths = [...new Set(data.map(item => {
          if (item.startDate) {
            return new Date(item.startDate).getMonth() + 1;
          }
          return null;
        }).filter(Boolean))];
        options.month = ['all', ...uniqueMonths.sort((a, b) => a - b)];
        
        const uniqueYears = [...new Set(data.map(item => {
          if (item.startDate) {
            return new Date(item.startDate).getFullYear();
          }
          return null;
        }).filter(Boolean))];
        options.year = ['all', ...uniqueYears.sort((a, b) => b - a)];
      }
    }

    return options;
  }, [data, dynamicFilters, isQuota, isStudentLeaves]);

  // Filter configuration based on mode
  const filterConfig = isQuota 
    ? [
        { 
          key: 'userRole', 
          label: 'leave.form.userRole', 
          options: filterOptions.userRole || [] 
        },
        { 
          key: 'academicYear', 
          label: 'leave.form.academicYear', 
          options: filterOptions.academicYear || [] 
        }
      ]
    : isStudentLeaves
    ? [
        { 
          key: 'status', 
          label: 'leave.form.status', 
          options: filterOptions.status || ['all', 'pending', 'approved', 'rejected'] 
        },
        { 
          key: 'leaveType', 
          label: 'leave.form.leaveType', 
          options: filterOptions.leaveType || ['all', 'sick', 'casual', 'annual', 'unpaid', 'other'] 
        },
        { 
          key: 'className', 
          label: 'student.form.class', 
          options: filterOptions.className || [] 
        },
        { 
          key: 'month', 
          label: 'common.month', 
          options: filterOptions.month || [] 
        }
      ]
    : [
        { 
          key: 'status', 
          label: 'leave.form.status', 
          options: filterOptions.status || ['all', 'pending', 'approved', 'rejected'] 
        },
        { 
          key: 'leaveType', 
          label: 'leave.form.leaveType', 
          options: filterOptions.leaveType || ['all', 'sick', 'casual', 'annual', 'unpaid', 'other'] 
        },
        { 
          key: 'month', 
          label: 'common.month', 
          options: filterOptions.month || [] 
        },
        { 
          key: 'year', 
          label: 'common.year', 
          options: filterOptions.year || [] 
        }
      ];

  // Function to get translated option labels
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
      },
      'userRole': {
        'student': t('leave.roles.student'),
        'teacher': t('leave.roles.teacher'),
        'staff': t('leave.roles.staff'),
        'admin': t('leave.roles.admin')
      },
      'month': {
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
      },
      'academicYear': {},
      'className': {},
      'year': {}
    };
    
    return translationMap[filterKey]?.[option] || option;
  };

  // Color scheme based on mode
  const filterColors = isQuota 
    ? {
        activeBg: 'bg-teal-50 dark:bg-teal-900/20',
        activeText: 'text-teal-700 dark:text-teal-300',
        activeBorder: 'border-teal-200 dark:border-teal-700',
        badge: 'bg-teal-500'
      }
    : isStudentLeaves
    ? {
        activeBg: 'bg-blue-50 dark:bg-blue-900/20',
        activeText: 'text-blue-700 dark:text-blue-300',
        activeBorder: 'border-blue-200 dark:border-blue-700',
        badge: 'bg-blue-500'
      }
    : {
        activeBg: 'bg-teal-50 dark:bg-teal-900/20',
        activeText: 'text-teal-700 dark:text-teal-300',
        activeBorder: 'border-teal-200 dark:border-teal-700',
        badge: 'bg-teal-500'
      };

  return (
    <BaseFilter
      filters={filters}
      onFilterChange={onFilterChange}
      onSearchChange={onSearchChange}
      searchTerm={searchTerm}
      isRTL={isRTL}
      showSearch={showSearch}
      showFilters={showFilters}
      filterConfig={filterConfig}
      getOptionLabel={getOptionLabel}
      filterColors={filterColors}
    />
  );
};

export default LeaveFilter;