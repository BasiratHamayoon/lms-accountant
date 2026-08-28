import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@maincomponents/components/ui/card';
import { Badge } from '@maincomponents/components/ui/badge';
import { Button } from '@maincomponents/components/ui/button';
import { ArrowRight, Receipt, TrendingUp, TrendingDown } from 'lucide-react';
import { getTransactionStatusColor, getTransactionIcon } from '@data/Constants';

const RecentTransactions = ({ 
  data = [], 
  title = "dashboard.recentTransactions",
  isRTL = false,
  onViewAll 
}) => {
  const { t } = useTranslation();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTransactionTypeColor = (type) => {
    const colors = {
      income: "text-emerald-600 dark:text-emerald-400",
      expense: "text-rose-600 dark:text-rose-400",
      salary: "text-blue-600 dark:text-blue-400"
    };
    return colors[type] || "text-gray-600 dark:text-gray-400";
  };

  const getTransactionTypeBg = (type) => {
    const colors = {
      income: "bg-emerald-50 dark:bg-emerald-900/20",
      expense: "bg-rose-50 dark:bg-rose-900/20",
      salary: "bg-blue-50 dark:bg-blue-900/20"
    };
    return colors[type] || "bg-gray-50 dark:bg-gray-900/20";
  };

  if (!data || data.length === 0) {
    return (
      <Card className="border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
            {t(title)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Receipt className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-gray-500 dark:text-gray-400">
              {t('dashboard.noTransactions')}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
              {t(title)}
            </CardTitle>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {data.length} {t('dashboard.items')}
            </p>
          </div>
          {onViewAll && (
            <Button
              variant="outline"
              size="sm"
              onClick={onViewAll}
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 border-blue-200 dark:border-blue-800 hover:border-blue-300 dark:hover:border-blue-700"
            >
              {t('common.viewAll')}
              <ArrowRight className={`w-4 h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto rounded-lg">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-800 dark:to-gray-900/50 border-b border-gray-200 dark:border-gray-800">
                <th className={`py-3 px-6 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider ${isRTL ? 'text-left' : ''}`}>
                  {t('dashboard.description')}
                </th>
                <th className={`py-3 px-6 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider ${isRTL ? 'text-left' : ''}`}>
                  {t('dashboard.amount')}
                </th>
                <th className={`py-3 px-6 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider ${isRTL ? 'text-left' : ''}`}>
                  {t('common.status')}
                </th>
                <th className={`py-3 px-6 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider ${isRTL ? 'text-left' : ''}`}>
                  {t('dashboard.date')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {data.map((transaction, index) => {
                const TransactionIcon = getTransactionIcon(transaction.type);
                
                return (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
                  >
                    <td className={`py-4 px-6 ${isRTL ? 'text-left' : ''}`}>
                      <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`p-2 rounded-lg ${getTransactionTypeBg(transaction.type)}`}>
                          <TransactionIcon className={`w-4 h-4 ${getTransactionTypeColor(transaction.type)}`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {transaction.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {transaction.transactionId}
                            </span>
                            <span className="text-xs text-gray-400 dark:text-gray-500">•</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {transaction.paymentMethod}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className={`py-4 px-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        {transaction.type === 'income' ? (
                          <TrendingUp className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-rose-500" />
                        )}
                        <span className={`text-sm font-semibold ${transaction.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {formatCurrency(transaction.amount)}
                        </span>
                      </div>
                    </td>
                    <td className={`py-4 px-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <Badge 
                        variant="secondary"
                        className={`text-xs px-3 py-1 font-semibold border ${getTransactionStatusColor(transaction.status)}`}
                      >
                        {t(`dashboard.status.${transaction.status}`)}
                      </Badge>
                    </td>
                    <td className={`py-4 px-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {formatDate(transaction.date)}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentTransactions;