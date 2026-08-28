import React, { useEffect, useCallback, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wallet,
  AlertCircle,
  Calendar,
  PieChart,
  BarChart3,
  Clock,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
  PolarAngleAxis,
} from 'recharts';
import StatsCard from '@maincomponents/cards/StatsCard';
import DashboardSkeleton from '../../maincomponents/Skeletons/DashboardSkeleton';
import { getDashboardSummary } from '@redux/actions/dashboard';
import { clearErrors } from '@redux/slice/dashboardSlice';
import { toast } from 'sonner';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const ChartCard = ({ title, subtitle, children, icon: Icon, action }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/20">
            <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          </div>
        )}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
      </div>
      {action}
    </div>
    {children}
  </div>
);

const CustomAreaTooltip = ({ active, payload, label, formatCurrency }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-lg font-bold text-gray-900 dark:text-white">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

const CustomRadialTooltip = ({ active, payload, formatCurrency }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{payload[0].name}</p>
        <p className="text-lg font-bold text-gray-900 dark:text-white">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

function useDebounce(fn, delay) {
  const timeoutRef = useRef(null);
  return useCallback((...args) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      fn(...args);
    }, delay);
  }, [fn, delay]);
}

const Dashboard = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isRTL = i18n.language === 'ar';

  const { dashboardSummary, loading, errors, lastUpdated } = useSelector(
    (state) => state.accounting
  );

  const fetchData = useCallback(async () => {
    try {
      await dispatch(getDashboardSummary()).unwrap();
    } catch (error) {
      toast.error(t('errors.fetchFailed'));
    }
  }, [dispatch, t]);

  const debouncedFetch = useDebounce(fetchData, 500);

  useEffect(() => {
    debouncedFetch();
    return () => {
      dispatch(clearErrors());
    };
  }, [debouncedFetch, dispatch]);

  const formatCurrency = useCallback((value) => {
    return new Intl.NumberFormat(isRTL ? 'ar-SA' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value || 0);
  }, [isRTL]);

  const formatCompactCurrency = useCallback((value) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
    return `$${value}`;
  }, []);

  const summaryData = useMemo(() => ({
    totalIncome: {
      monthly: dashboardSummary?.totalIncome?.monthly ?? 0,
      pendingDues: dashboardSummary?.totalIncome?.pendingDues ?? 0
    },
    totalExpense: {
      monthly: dashboardSummary?.totalExpense?.monthly ?? 0,
      salary: dashboardSummary?.totalExpense?.salary ?? 0
    },
    monthlyCollection: {
      labels: dashboardSummary?.monthlyCollection?.labels ?? [],
      data: dashboardSummary?.monthlyCollection?.data ?? []
    }
  }), [dashboardSummary]);

  const calculations = useMemo(() => {
    const { totalIncome, totalExpense } = summaryData;
    const totalExpenses = totalExpense.monthly + totalExpense.salary;
    const netProfit = totalIncome.monthly - totalExpenses;
    const profitMargin = totalIncome.monthly > 0
      ? ((netProfit / totalIncome.monthly) * 100).toFixed(1)
      : 0;
    return { totalExpenses, netProfit, profitMargin };
  }, [summaryData]);

  const statsCards = useMemo(() => {
    const { totalIncome, totalExpense } = summaryData;
    const { netProfit, profitMargin } = calculations;
    return [
      {
        id: 'income',
        title: t('dashboard.totalIncome'),
        value: formatCurrency(totalIncome.monthly),
        subtitle: `${t('dashboard.pendingDues')}: ${formatCurrency(totalIncome.pendingDues)}`,
        subtitleColor: totalIncome.pendingDues > 0 ? 'warning' : 'default',
        icon: TrendingUp,
        color: 'blue',
      },
      {
        id: 'expense',
        title: t('dashboard.totalExpense'),
        value: formatCurrency(totalExpense.monthly),
        subtitle: t('dashboard.monthlyExpenses'),
        icon: TrendingDown,
        color: 'green',
        route: '/accounting/expenses',
      },
      {
        id: 'salary',
        title: t('dashboard.monthlySalary'),
        value: formatCurrency(totalExpense.salary),
        subtitle: t('dashboard.staffPayroll'),
        icon: DollarSign,
        color: 'purple',
      },
      {
        id: 'profit',
        title: t('dashboard.netProfit'),
        value: formatCurrency(netProfit),
        subtitle: `${t('dashboard.margin')}: ${profitMargin}%`,
        icon: Wallet,
        color: 'teal',
      }
    ];
  }, [summaryData, calculations, formatCurrency, t]);

  const chartData = useMemo(() => {
    const { monthlyCollection } = summaryData;
    return monthlyCollection.labels.map((label, index) => ({
      name: label,
      value: monthlyCollection.data[index] || 0,
    }));
  }, [summaryData]);

  const chartStats = useMemo(() => {
    const values = chartData.map(item => item.value);
    const total = values.reduce((sum, val) => sum + val, 0);
    const max = Math.max(...values, 0);
    const maxMonth = chartData.find(item => item.value === max)?.name || '-';
    return { total, max, maxMonth, hasData: total > 0 };
  }, [chartData]);

  const radialData = useMemo(() => {
    const { totalIncome, totalExpense } = summaryData;
    const { netProfit } = calculations;
    const maxVal = Math.max(totalIncome.monthly, totalExpense.monthly, totalExpense.salary, Math.abs(netProfit), 1);
    return [
      {
        name: t('dashboard.totalIncome'),
        value: totalIncome.monthly,
        fill: '#3B82F6',
        pct: Math.round((totalIncome.monthly / maxVal) * 100),
      },
      {
        name: t('dashboard.totalExpense'),
        value: totalExpense.monthly,
        fill: '#10B981',
        pct: Math.round((totalExpense.monthly / maxVal) * 100),
      },
      {
        name: t('dashboard.monthlySalary'),
        value: totalExpense.salary,
        fill: '#8B5CF6',
        pct: Math.round((totalExpense.salary / maxVal) * 100),
      },
      {
        name: t('dashboard.netProfit'),
        value: Math.abs(netProfit),
        fill: netProfit >= 0 ? '#14B8A6' : '#EF4444',
        pct: Math.round((Math.abs(netProfit) / maxVal) * 100),
      },
    ];
  }, [summaryData, calculations, t]);

  const handleRefresh = useDebounce(() => {
    fetchData();
    toast.success(t('dashboard.refreshing'));
  }, 500);

  if (loading.summary && !lastUpdated) {
    return <DashboardSkeleton isRTL={isRTL} />;
  }

  return (
    <div className="space-y-6 py-6 px-2" dir={isRTL ? 'rtl' : 'ltr'}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
            {t('header.dashboardOverview')}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {t('dashboard.accountantWelcome')}
          </p>
          {lastUpdated && (
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
              <Clock className="w-4 h-4" />
              <span>
                {t('dashboard.lastUpdated')}: {new Date(lastUpdated).toLocaleString(isRTL ? 'ar-SA' : 'en-US')}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/reports')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl
                       bg-blue-500 hover:bg-primary-700 text-white
                       transition-colors shadow-sm"
          >
            <BarChart3 className="w-4 h-4" />
            <span className="hidden sm:inline">{t('dashboard.viewReports')}</span>
          </motion.button>
        </div>
      </motion.div>

      {errors.summary && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800
                     rounded-xl p-4 flex items-center gap-3"
        >
          <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-500" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-red-700 dark:text-red-400">{t('errors.errorOccurred')}</p>
            <p className="text-sm text-red-600 dark:text-red-300">{errors.summary}</p>
          </div>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg
                       transition-colors text-sm font-medium"
          >
            {t('common.retry')}
          </button>
        </motion.div>
      )}

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {statsCards.map((stat) => (
          <motion.div key={stat.id} variants={itemVariants}>
            <StatsCard
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              subtitleColor={stat.subtitleColor}
              icon={stat.icon}
              color={stat.color}
              trend={stat.trend}
              onClick={stat.route ? () => navigate(stat.route) : undefined}
              isLoading={loading.summary}
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ChartCard
            title={t('dashboard.monthlyCollection')}
            subtitle={chartStats.hasData
              ? `${t('dashboard.total')}: ${formatCurrency(chartStats.total)}`
              : t('dashboard.noDataAvailable')
            }
            icon={BarChart3}
            action={
              <select className="text-sm bg-gray-100 dark:bg-gray-700 border-0 rounded-lg
                                 px-3 py-2 text-gray-600 dark:text-gray-300 focus:ring-2
                                 focus:ring-primary-500">
                <option value="6months">{t('dashboard.last6Months')}</option>
                <option value="year">{t('dashboard.thisYear')}</option>
                <option value="all">{t('dashboard.allTime')}</option>
              </select>
            }
          >
            <div className="h-80">
              {chartStats.hasData ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.35} />
                        <stop offset="60%" stopColor="#8B5CF6" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-700" />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6B7280', fontSize: 12 }}
                      reversed={isRTL}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6B7280', fontSize: 12 }}
                      tickFormatter={formatCompactCurrency}
                      orientation={isRTL ? 'right' : 'left'}
                    />
                    <Tooltip content={<CustomAreaTooltip formatCurrency={formatCurrency} />} />
                    <Area
                      type="monotoneX"
                      dataKey="value"
                      stroke="url(#strokeGradient)"
                      strokeWidth={3}
                      fill="url(#colorPrimary)"
                      dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4, stroke: '#fff' }}
                      activeDot={{ r: 7, fill: '#8B5CF6', stroke: '#fff', strokeWidth: 2, filter: 'url(#glow)' }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <BarChart3 className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-lg font-medium">{t('dashboard.noCollectionData')}</p>
                  <p className="text-sm">{t('dashboard.dataWillAppear')}</p>
                </div>
              )}
            </div>
          </ChartCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ChartCard
            title={t('dashboard.collectionSummary')}
            icon={PieChart}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {t('dashboard.collected')}
                  </span>
                </div>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {formatCurrency(chartStats.total)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {t('dashboard.pending')}
                  </span>
                </div>
                <span className="font-semibold text-orange-600 dark:text-orange-400">
                  {formatCurrency(summaryData.totalIncome.pendingDues)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {t('dashboard.highestMonth')}
                  </span>
                </div>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {chartStats.maxMonth}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {t('dashboard.highestValue')}
                  </span>
                </div>
                <span className="font-semibold text-purple-600 dark:text-purple-400">
                  {formatCurrency(chartStats.max)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {t('dashboard.totalExpenses')}
                  </span>
                </div>
                <span className="font-semibold text-red-600 dark:text-red-400">
                  {formatCurrency(calculations.totalExpenses)}
                </span>
              </div>
            </div>
          </ChartCard>
        </motion.div>
      </div>

      {chartStats.hasData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <ChartCard
                title={t('dashboard.monthlyBreakdown')}
                subtitle={t('dashboard.collectionByMonth')}
                icon={Calendar}
              >
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="barGradientBlue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.02} />
                        </linearGradient>
                        <linearGradient id="barStroke" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#06B6D4" />
                          <stop offset="100%" stopColor="#10B981" />
                        </linearGradient>
                        <filter id="glow2">
                          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} className="dark:stroke-gray-700" />
                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                        reversed={isRTL}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                        tickFormatter={formatCompactCurrency}
                        orientation={isRTL ? 'right' : 'left'}
                      />
                      <Tooltip content={<CustomAreaTooltip formatCurrency={formatCurrency} />} />
                      <Area
                        type="bump"
                        dataKey="value"
                        stroke="url(#barStroke)"
                        strokeWidth={2.5}
                        fill="url(#barGradientBlue)"
                        dot={{ fill: '#06B6D4', strokeWidth: 2, r: 3, stroke: '#fff' }}
                        activeDot={{ r: 6, fill: '#10B981', stroke: '#fff', strokeWidth: 2, filter: 'url(#glow2)' }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>
            </div>

            <div className="lg:col-span-2">
              <ChartCard
                title={t('dashboard.netProfit')}
                subtitle={`${t('dashboard.margin')}: ${calculations.profitMargin}%`}
                icon={PieChart}
              >
                <div className="h-64 flex flex-col items-center justify-center">
                  <ResponsiveContainer width="100%" height="80%">
                    <RadialBarChart
                      cx="50%"
                      cy="50%"
                      innerRadius="25%"
                      outerRadius="90%"
                      barSize={14}
                      data={radialData}
                      startAngle={90}
                      endAngle={-270}
                    >
                      <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                      <RadialBar
                        background={{ fill: '#F3F4F6' }}
                        dataKey="pct"
                        angleAxisId={0}
                        cornerRadius={8}
                      />
                      <Tooltip content={<CustomRadialTooltip formatCurrency={formatCurrency} />} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-1">
                    {radialData.map((entry) => (
                      <div key={entry.name} className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: entry.fill }} />
                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[80px]">{entry.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ChartCard>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;