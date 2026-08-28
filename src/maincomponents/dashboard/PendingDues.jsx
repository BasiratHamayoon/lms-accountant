import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@maincomponents/components/ui/card';
import { Badge } from '@maincomponents/components/ui/badge';
import { Button } from '@maincomponents/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@maincomponents/components/ui/avatar';
import { ArrowRight, AlertCircle, Clock, Calendar, DollarSign } from 'lucide-react';

const PendingDues = ({ 
  data = [], 
  title = "dashboard.pendingDues",
  isRTL = false,
  onViewAll 
}) => {
  const { t } = useTranslation();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // Get avatar color based on index
  const getAvatarColor = (index) => {
    const colors = [
      { bg: 'bg-blue-100 dark:bg-blue-900/40', text: 'text-blue-700 dark:text-blue-300' },
      { bg: 'bg-emerald-100 dark:bg-emerald-900/40', text: 'text-emerald-700 dark:text-emerald-300' },
      { bg: 'bg-purple-100 dark:bg-purple-900/40', text: 'text-purple-700 dark:text-purple-300' },
      { bg: 'bg-amber-100 dark:bg-amber-900/40', text: 'text-amber-700 dark:text-amber-300' },
      { bg: 'bg-rose-100 dark:bg-rose-900/40', text: 'text-rose-700 dark:text-rose-300' },
      { bg: 'bg-cyan-100 dark:bg-cyan-900/40', text: 'text-cyan-700 dark:text-cyan-300' },
    ];
    return colors[index % colors.length];
  };

  // Get status badge with improved styling
  const getStatusBadge = (status, daysOverdue) => {
    if (status === 'overdue') {
      return (
        <Badge className="bg-gradient-to-r from-rose-50 to-rose-100/80 text-rose-700 border-rose-200 dark:from-rose-900/30 dark:to-rose-800/30 dark:text-rose-300 dark:border-rose-700 text-xs px-2.5 py-0.5 font-medium">
          <AlertCircle className="w-3 h-3 mr-1.5" />
          {daysOverdue} {t('common.days')} {t('dashboard.overdue')}
        </Badge>
      );
    }
    
    if (daysOverdue > 0) {
      return (
        <Badge className="bg-gradient-to-r from-amber-50 to-amber-100/80 text-amber-700 border-amber-200 dark:from-amber-900/30 dark:to-amber-800/30 dark:text-amber-300 dark:border-amber-700 text-xs px-2.5 py-0.5 font-medium">
          <Clock className="w-3 h-3 mr-1.5" />
          {daysOverdue} {t('common.days')} {t('dashboard.late')}
        </Badge>
      );
    }
    
    return (
      <Badge className="bg-gradient-to-r from-blue-50 to-blue-100/80 text-blue-700 border-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 dark:text-blue-300 dark:border-blue-700 text-xs px-2.5 py-0.5 font-medium">
        <Calendar className="w-3 h-3 mr-1.5" />
        {t('dashboard.dueSoon')}
      </Badge>
    );
  };

  // Get initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (!data || data.length === 0) {
    return (
      <Card className="border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/80">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
            {t(title)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
              <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t('dashboard.noPendingDues')}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/80">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-bold text-gray-900 dark:text-white">
              {t(title)}
            </CardTitle>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Total: <span className="font-semibold text-gray-700 dark:text-gray-300">
                {formatCurrency(data.reduce((sum, due) => sum + due.dueAmount, 0))}
              </span>
            </p>
          </div>
          {onViewAll && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onViewAll}
              className="h-8 px-2.5 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              {t('common.viewAll')}
              <ArrowRight className={`w-3 h-3 ${isRTL ? 'mr-1.5 rotate-180' : 'ml-1.5'}`} />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-1.5 px-1.5 py-1">
          {data.map((due, index) => {
            const avatarColor = getAvatarColor(index);
            
            return (
              <motion.div
                key={due.id}
                initial={{ opacity: 0, x: isRTL ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50/70 dark:hover:bg-gray-800/30 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-800"
              >
                <div className={`flex items-center gap-2.5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Avatar className={`h-9 w-9 border ${avatarColor.bg}`}>
                    <AvatarFallback className={`text-xs font-semibold ${avatarColor.text}`}>
                      {getInitials(due.studentName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className={isRTL ? 'text-left' : ''}>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                      {due.studentName}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {due.class}
                    </p>
                  </div>
                </div>
                
                <div className={`flex flex-col items-end gap-1.5 ${isRTL ? 'items-start' : 'items-end'}`}>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {formatCurrency(due.dueAmount)}
                  </p>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-none">
                    {t('dashboard.dueDate')}: {formatDate(due.dueDate)}
                  </p>
                
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default PendingDues;