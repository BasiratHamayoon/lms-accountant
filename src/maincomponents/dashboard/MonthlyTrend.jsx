import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@maincomponents/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MonthlyTrend = ({ 
  data = [], 
  title = "dashboard.monthlyTrend",
  isRTL = false 
}) => {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language;

  const formatCurrency = (amount) => {
    // Always use English formatting for numbers, regardless of language
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-800" dir={isRTL ? 'rtl' : 'ltr'}>
          <p className="font-semibold text-gray-900 dark:text-white mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-emerald-600 dark:text-emerald-400">
                {currentLanguage === 'ar' ? 'الدخل:' : 'Income:'}
              </span>{' '}
              <span className="font-semibold">{formatCurrency(payload[0].value)}</span>
            </p>
            <p className="text-sm">
              <span className="text-rose-600 dark:text-rose-400">
                {currentLanguage === 'ar' ? 'المصروفات:' : 'Expense:'}
              </span>{' '}
              <span className="font-semibold">{formatCurrency(payload[1].value)}</span>
            </p>
            <p className="text-sm">
              <span className="text-blue-600 dark:text-blue-400">
                {currentLanguage === 'ar' ? 'الربح:' : 'Profit:'}
              </span>{' '}
              <span className="font-semibold">{formatCurrency(payload[2].value)}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const calculateTotal = (type) => {
    return data.reduce((sum, item) => sum + item[type], 0);
  };

  const calculateAverage = (type) => {
    return calculateTotal(type) / data.length;
  };

  const calculateChange = () => {
    if (data.length < 2) return 0;
    const currentProfit = data[0].profit;
    const previousProfit = data[1].profit;
    return ((currentProfit - previousProfit) / previousProfit) * 100;
  };

  const profitChange = calculateChange();

  // Format Y-axis tick values - always English format for numbers
  const yAxisTickFormatter = (value) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value}`;
  };

  // Get month names from translation files
  const getMonthName = (monthAbbr) => {
    // Map month abbreviations to their numeric equivalents for translation
    const monthMap = {
      Jan: '1', Feb: '2', Mar: '3', Apr: '4', May: '5', Jun: '6',
      Jul: '7', Aug: '8', Sep: '9', Oct: '10', Nov: '11', Dec: '12'
    };
    
    const monthNumber = monthMap[monthAbbr];
    if (monthNumber) {
      return t(`salary.months.${monthNumber}`);
    }
    return monthAbbr;
  };

  // Translate data month names using translation files
  const translatedData = data.map(item => ({
    ...item,
    month: getMonthName(item.month)
  }));

  // Profit change text translation
  const getProfitChangeText = () => {
    if (currentLanguage === 'ar') {
      return 'تغير الربح';
    }
    return 'profit change';
  };

  // Chart title translation
  const getChartTitle = () => {
    if (currentLanguage === 'ar') {
      return 'الأداء الشهري';
    }
    return 'Monthly Performance';
  };

  return (
    <Card className="border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/80 backdrop-blur-sm">
      <CardHeader className="pb-6">
        <div className="flex items-center justify-between" dir={isRTL ? 'rtl' : 'ltr'}>
          <div>
            <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
              {t(title)}
            </CardTitle>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {t('dashboard.comparisonWithPrevious')}
            </p>
          </div>
          {profitChange !== 0 && (
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-1 ${profitChange > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {profitChange > 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="font-semibold">
                  {profitChange > 0 ? '+' : ''}{profitChange.toFixed(1)}%
                </span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {getProfitChangeText()}
              </span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-900/10 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/50">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300 mb-2">
              {t('dashboard.totalIncome')}
            </p>
            <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
              {formatCurrency(calculateTotal('income'))}
            </p>
            <p className="text-xs text-emerald-600/80 dark:text-emerald-400/80 mt-1">
              {currentLanguage === 'ar' ? 'المعدل:' : 'Avg:'} {formatCurrency(calculateAverage('income'))}
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-rose-50 to-rose-100/50 dark:from-rose-900/20 dark:to-rose-900/10 rounded-xl p-4 border border-rose-100 dark:border-rose-800/50">
            <p className="text-sm font-medium text-rose-700 dark:text-rose-300 mb-2">
              {t('dashboard.totalExpense')}
            </p>
            <p className="text-2xl font-bold text-rose-900 dark:text-rose-100">
              {formatCurrency(calculateTotal('expense'))}
            </p>
            <p className="text-xs text-rose-600/80 dark:text-rose-400/80 mt-1">
              {currentLanguage === 'ar' ? 'المعدل:' : 'Avg:'} {formatCurrency(calculateAverage('expense'))}
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-900/10 rounded-xl p-4 border border-blue-100 dark:border-blue-800/50">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-2">
              {t('dashboard.netProfit')}
            </p>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
              {formatCurrency(calculateTotal('profit'))}
            </p>
            <p className="text-xs text-blue-600/80 dark:text-blue-400/80 mt-1">
              {currentLanguage === 'ar' ? 'المعدل:' : 'Avg:'} {formatCurrency(calculateAverage('profit'))}
            </p>
          </div>
        </div>
        <div className="h-96 pb-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
            {getChartTitle()}
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={translatedData.slice(0, 6)} 
              margin={{ 
                top: 20, 
                right: isRTL ? 20 : 30, 
                left: isRTL ? 30 : 20, 
                bottom: 5 
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis 
                dataKey="month" 
                stroke="#6B7280"
                tick={{ 
                  fill: '#6B7280',
                  fontSize: 12,
                  textAnchor: isRTL ? 'end' : 'start'
                }}
                interval={0}
                tickMargin={8}
              />
              <YAxis 
                stroke="#6B7280"
                tick={{ 
                  fill: '#6B7280',
                  fontSize: 12
                }}
                tickFormatter={yAxisTickFormatter}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="income" 
                name={currentLanguage === 'ar' ? 'الدخل' : 'Income'} 
                fill="#10B981" 
                radius={[4, 4, 0, 0]}
                stroke="#059669"
                strokeWidth={1}
              />
              <Bar 
                dataKey="expense" 
                name={currentLanguage === 'ar' ? 'المصروفات' : 'Expense'} 
                fill="#F43F5E" 
                radius={[4, 4, 0, 0]}
                stroke="#E11D48"
                strokeWidth={1}
              />
              <Bar 
                dataKey="profit" 
                name={currentLanguage === 'ar' ? 'الربح' : 'Profit'} 
                fill="#3B82F6" 
                radius={[4, 4, 0, 0]}
                stroke="#2563EB"
                strokeWidth={1}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default MonthlyTrend;