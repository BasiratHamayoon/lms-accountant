// Reports.jsx
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchReportCards,
  fetchGraphData,
  fetchFeeReports,
  fetchExpenseReports
} from '../../redux/actions/report';
import { ANIMATION_CONFIG, CHART_CONSTANTS } from '@data/Constants';
import { toast } from 'sonner';
import { Button } from '@maincomponents/components/ui/button';
import StatsCard from '@maincomponents/cards/StatsCard';
import PageHeader from '@maincomponents/headerbar/PageHeader';
import { UnifiedChart } from '@maincomponents/charts/UnifiedChart';
import ViewReportModal from '@maincomponents/modal/viewModals/ViewReportModal';
import ReportsTable from '@maincomponents/tables/ReportsTable';
import { Wallet, TrendingDown, AlertCircle, PiggyBank } from 'lucide-react';

const DEFAULT_CARDS = {
  totalFeeCollection: 0,
  totalExpense: 0,
  totalPendingFees: 0,
  netBalance: 0
};

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

const Reports = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const isRTL = i18n.language === 'ar';
  const currentLanguage = i18n.language;
  const initialFetchDone = useRef(false);

  const { cards = DEFAULT_CARDS, graphData = [], feeRecords = [], expenseRecords = [], loading = {} } = useSelector(
    (state) => state.reports
  );

  const safeCards = useMemo(() => ({ ...DEFAULT_CARDS, ...(cards || {}) }), [cards]);

  const statsLoading = loading.cards || false;
  const chartsLoading = loading.graph || false;
  const listLoading = loading.fees || loading.expenses || false;

  const [selectedReport, setSelectedReport] = useState(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [activeChart, setActiveChart] = useState('overview');
  const [isViewReportModalOpen, setIsViewReportModalOpen] = useState(false);
  const [reportsSearch, setReportsSearch] = useState('');
  const [reportsFilters, setReportsFilters] = useState({});
  const [reportsPage, setReportsPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const debouncedSearch = useDebounce(reportsSearch, 500);

  const loadData = useCallback(() => {
    dispatch(fetchReportCards());
    dispatch(fetchGraphData());
    dispatch(fetchFeeReports(50));
    dispatch(fetchExpenseReports(50));
  }, [dispatch]);

  useEffect(() => {
    if (!initialFetchDone.current) {
      loadData();
      initialFetchDone.current = true;
    }
  }, [loadData]);

  const unifiedReportsData = useMemo(() => {
    const safelyGetString = (val) => {
      if (val === null || val === undefined) return '';
      if (typeof val === 'string') return val;
      if (typeof val === 'number') return String(val);
      if (typeof val === 'object') {
        return val[currentLanguage] || val['en'] || val['ar'] || Object.values(val)[0] || '';
      }
      return '';
    };

    const fees = (feeRecords || []).map((item) => ({
      id: item.feeId || item._id,
      title: `${t('reports.feeCollection')} - ${safelyGetString(item.name)}`,
      description: `Class: ${item.class}, Mode: ${item.mode}`,
      reportType: 'financial',
      period: 'daily',
      generatedAt: new Date().toISOString(),
      generatedBy: 'System',
      netBalance: item.paid,
      status: 'completed',
      originalData: item
    }));

    const expenses = (expenseRecords || []).map((item) => ({
      id: item._id || Math.random(),
      title: `${t('reports.expense')} - ${safelyGetString(item.category)}`,
      description: safelyGetString(item.note),
      reportType: 'analytical',
      period: 'daily',
      generatedAt: new Date().toISOString(),
      generatedBy: 'Admin',
      netBalance: -item.amount,
      status: 'completed',
      originalData: item
    }));

    return [...fees, ...expenses];
  }, [feeRecords, expenseRecords, t, currentLanguage]);

  const filteredReports = useMemo(() => {
    let filtered = [...unifiedReportsData];

    if (debouncedSearch) {
      const searchLower = debouncedSearch.toLowerCase();
      filtered = filtered.filter(
        (report) =>
          report.title?.toLowerCase().includes(searchLower) ||
          report.description?.toLowerCase().includes(searchLower)
      );
    }

    if (reportsFilters.reportType && reportsFilters.reportType !== 'all') {
      filtered = filtered.filter(
        (report) => report.reportType === reportsFilters.reportType
      );
    }

    return filtered;
  }, [unifiedReportsData, debouncedSearch, reportsFilters]);

  const paginatedReports = useMemo(() => {
    const startIndex = (reportsPage - 1) * pageSize;
    return filteredReports.slice(startIndex, startIndex + pageSize);
  }, [filteredReports, reportsPage, pageSize]);

  const monthlyComparisonData = useMemo(() => {
    if (!graphData || graphData.length === 0) return [];
    return graphData.map((d) => ({
      month: d.month,
      fee: d.fee,
      expense: d.expense,
      profit: d.fee - d.expense
    }));
  }, [graphData]);

  const feeExpenseData = useMemo(
    () => [
      { name: t('reports.feeCollection'), value: safeCards.totalFeeCollection },
      { name: t('reports.totalExpenses'), value: safeCards.totalExpense }
    ],
    [safeCards, t]
  );

  const monthlyComparisonConfig = useMemo(() => ({
    xAxisKey: 'month',
    areas: [
      { dataKey: 'fee', name: t('reports.feeCollection'), color: '#f59e0b' },
      { dataKey: 'expense', name: t('reports.totalExpenses'), color: '#ef4444' }
    ],
    ...(CHART_CONSTANTS?.REPORTS?.MONTHLY_COMPARISON || {})
  }), [t]);

  const feeExpenseConfig = useMemo(() => ({
    colors: ['#f59e0b', '#ef4444', '#10b981', '#3b82f6'],
    ...(CHART_CONSTANTS?.REPORTS?.FEE_VS_EXPENSE || {})
  }), []);

  const formatCurrency = (amount) => {
    return `${amount?.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }) || '0'}`;
  };

  const handleViewReport = useCallback((report) => {
    setIsViewReportModalOpen(true);
    setIsDetailsLoading(true);
    setSelectedReport(null);
    setTimeout(() => {
      setSelectedReport(report);
      setIsDetailsLoading(false);
    }, 0);
  }, []);

  const handleDownloadReport = useCallback(() => toast.success(t('reports.downloading')), [t]);
  const handlePrintReport = useCallback(() => toast.success(t('reports.printing')), [t]);
  const handleShareReport = useCallback(() => toast.success(t('reports.shared')), [t]);

  const handleReportsFilterChange = useCallback((filterKey, value) => {
    setReportsFilters((prev) => ({ ...prev, [filterKey]: value }));
    setReportsPage(1);
  }, []);

  const handleSearchChange = useCallback((val) => {
    setReportsSearch(val);
    setReportsPage(1);
  }, []);

  const handlePageChange = useCallback((page) => setReportsPage(page), []);

  const handlePageSizeChange = useCallback((size) => {
    setPageSize(size);
    setReportsPage(1);
  }, []);

  const renderCharts = () => {
    const commonProps = {
      isRTL,
      currentLanguage,
      loading: chartsLoading
    };

    if (activeChart === 'monthly') {
      return (
        <UnifiedChart
          data={monthlyComparisonData}
          type="curve"
          config={monthlyComparisonConfig}
          title={t('reports.monthlyComparison')}
          {...commonProps}
        />
      );
    }

    if (activeChart === 'feeExpense') {
      return (
        <UnifiedChart
          data={feeExpenseData}
          type="pie"
          config={feeExpenseConfig}
          title={t('reports.feeExpenseComparison')}
          showLegend
          {...commonProps}
        />
      );
    }

    return (
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <UnifiedChart
          data={monthlyComparisonData}
          type="curve"
          config={monthlyComparisonConfig}
          title={t('reports.monthlyComparison')}
          {...commonProps}
        />
        <UnifiedChart
          data={feeExpenseData}
          type="pie"
          config={feeExpenseConfig}
          title={t('reports.feeExpenseComparison')}
          showLegend
          {...commonProps}
        />
      </div>
    );
  };

  const statsData = [
    { title: 'reports.totalCollection', value: safeCards.totalFeeCollection, icon: Wallet, color: 'blue' },
    { title: 'reports.totalExpenses', value: safeCards.totalExpense, icon: TrendingDown, color: 'green' },
    { title: 'reports.pendingFees', value: safeCards.totalPendingFees, icon: AlertCircle, color: 'purple' },
    { title: 'reports.netBalance', value: safeCards.netBalance, icon: PiggyBank, color: 'teal' }
  ];

  return (
    <div className="space-y-6 py-6 px-2" dir={isRTL ? 'rtl' : 'ltr'}>
      <PageHeader
        title={t('sidebar.reports')}
        description={t('reports.pageDescription')}
        isRTL={isRTL}
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: ANIMATION_CONFIG.stagger.fast }
          }
        }}
      >
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            title={t(stat.title)}
            value={formatCurrency(stat.value)}
            icon={stat.icon}
            color={stat.color}
            delay={index * ANIMATION_CONFIG.stagger.fast}
            isRTL={isRTL}
            loading={statsLoading}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`flex flex-wrap gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
      >
        {['overview', 'monthly', 'feeExpense'].map((chartType) => (
          <Button
            key={chartType}
            variant={activeChart === chartType ? 'default' : 'outline'}
            onClick={() => setActiveChart(chartType)}
            disabled={chartsLoading}
            className={`transition-all duration-200 ${
              activeChart === chartType
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {t(`reports.${chartType}`)}
          </Button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {renderCharts()}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <ReportsTable
          data={paginatedReports}
          onView={handleViewReport}
          onDownload={handleDownloadReport}
          onPrint={handlePrintReport}
          onShare={handleShareReport}
          showPagination
          isRTL={isRTL}
          currentLanguage={currentLanguage}
          searchTerm={reportsSearch}
          onSearchChange={handleSearchChange}
          filters={reportsFilters}
          onFilterChange={handleReportsFilterChange}
          pageSize={pageSize}
          currentPage={reportsPage}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          totalItems={filteredReports.length}
          totalPages={Math.ceil(filteredReports.length / pageSize)}
          loading={listLoading}
          serverSidePagination={false}
        />
      </motion.div>

      <ViewReportModal
        isOpen={isViewReportModalOpen}
        onClose={() => {
          setIsViewReportModalOpen(false);
          setSelectedReport(null);
        }}
        data={selectedReport}
        isLoading={isDetailsLoading}
        isRTL={isRTL}
        currentLanguage={currentLanguage}
        onDownload={handleDownloadReport}
        onPrint={handlePrintReport}
        onShare={handleShareReport}
      />
    </div>
  );
};

export default Reports;