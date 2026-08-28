// Expenses.jsx
import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  fetchExpenseStats,
  processExpense,
  fetchExpenseDetails
} from '@redux/actions/expense';
import { Button } from '@maincomponents/components/ui/button';
import { Plus, FileText } from 'lucide-react';
import ExpenseTable from '@maincomponents/tables/ExpenseTable';
import PageHeader from '@maincomponents/headerbar/PageHeader';
import { UnifiedChart } from '@maincomponents/charts/UnifiedChart';
import ViewExpenseModal from '@maincomponents/modal/viewModals/ViewExpenseModal';
import ExpenseModalFields from '@maincomponents/modal/addEditModals/ExpenseModalFields';
import BaseCreateModal from '@maincomponents/modal/addEditModals/BaseCreateModal';
import { DEPARTMENTS } from '@data/expenseData';
import { toast } from 'sonner';

const DEFAULT_PAGINATION = { currentPage: 1, totalExpenses: 0, totalPages: 1 };

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

const Expenses = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const isRTL = i18n.language === 'ar';
  const currentLanguage = i18n.language;
  const initialFetchDone = useRef(false);

  const { expenses = [], stats = {}, pagination = DEFAULT_PAGINATION, loading } = useSelector(
    (state) => state.expenses
  );

  const safePagination = useMemo(
    () => ({ ...DEFAULT_PAGINATION, ...(pagination || {}) }),
    [pagination]
  );

  const chartsLoading = typeof loading === 'object' ? loading.charts || false : !!loading;

  const [selectedExpense, setSelectedExpense] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [activeChart, setActiveChart] = useState('overview');
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    category: '',
    startDate: null,
    endDate: null
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const loadData = useCallback(
    (isInitial = false) => {
      const params = {
        page: currentPage,
        limit,
        search: debouncedSearchTerm || undefined,
        ...filters
      };
      if (params.status === 'all') delete params.status;
      if (!params.category || params.category === 'all') delete params.category;
      dispatch(fetchExpenses(params));
      if (isInitial) {
        dispatch(fetchExpenseStats({ ...filters }));
      }
    },
    [dispatch, currentPage, limit, debouncedSearchTerm, filters]
  );

  useEffect(() => {
    if (!initialFetchDone.current) {
      loadData(true);
      initialFetchDone.current = true;
    } else {
      loadData(false);
    }
  }, [currentPage, limit, debouncedSearchTerm, filters, loadData]);

  const categoryChartData = useMemo(() => {
    if (!expenses || expenses.length === 0) return [];
    const categoryCounts = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(categoryCounts).map(([category, count]) => ({
      name: category,
      value: count
    }));
  }, [expenses]);

  const statusChartData = useMemo(() => {
    if (stats.statusBreakdown && stats.statusBreakdown.length > 0) {
      return stats.statusBreakdown.map((item) => ({
        name: item._id,
        value: item.count
      }));
    }
    if (!expenses || expenses.length === 0) return [];
    const statusCounts = expenses.reduce((acc, expense) => {
      acc[expense.status] = (acc[expense.status] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status,
      value: count
    }));
  }, [expenses, stats]);

  const handleInputChange = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        amount: parseFloat(formData.amount),
        department:
          typeof formData.department === 'object'
            ? formData.department.id
            : formData.department
      };
      if (typeof formData.title === 'string') {
        payload.title = { en: formData.title, ar: formData.title };
      }
      if (modalMode === 'add') {
        await dispatch(createExpense(payload)).unwrap();
        toast.success(t('expense.messages.createSuccess'));
      } else if (modalMode === 'edit' && selectedExpense) {
        await dispatch(
          updateExpense({
            id: selectedExpense.id || selectedExpense._id,
            data: payload
          })
        ).unwrap();
        toast.success(t('expense.messages.updateSuccess'));
      }
      setIsModalOpen(false);
      setFormData({});
      setSelectedExpense(null);
      loadData(true);
    } catch (error) {
      toast.error(t('expense.messages.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddExpense = () => {
    setSelectedExpense(null);
    setModalMode('add');
    setFormData({
      title: { en: '', ar: '' },
      amount: '',
      date: new Date().toISOString().split('T')[0],
      category: '',
      subcategory: { en: '', ar: '' },
      paymentMethod: '',
      description: { en: '', ar: '' },
      department: '',
      status: 'pending'
    });
    setIsModalOpen(true);
  };

  const handleEditExpense = (expense) => {
    setSelectedExpense(expense);
    setModalMode('edit');
    setFormData({
      title: expense.title,
      amount: expense.amount,
      date: expense.date ? new Date(expense.date).toISOString().split('T')[0] : '',
      category: expense.category,
      subcategory: expense.subcategory || { en: '', ar: '' },
      paymentMethod: expense.paymentMethod,
      description: expense.description || { en: '', ar: '' },
      department:
        expense.department?.id || expense.department?._id || expense.department || '',
      status: expense.status
    });
    setIsModalOpen(true);
  };

  const handleViewExpense = async (expense) => {
    const expenseId = expense.id || expense._id;
    setIsViewModalOpen(true);
    setIsDetailsLoading(true);
    setSelectedExpense(null);
    try {
      const result = await dispatch(fetchExpenseDetails(expenseId)).unwrap();
      setSelectedExpense(result);
    } catch (error) {
      toast.error(t('expense.fetchDetailsError') || 'Could not load details');
      setIsViewModalOpen(false);
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    if (window.confirm(t('common.confirmDelete'))) {
      await dispatch(deleteExpense(expenseId));
      if (
        selectedExpense?.id === expenseId ||
        selectedExpense?._id === expenseId
      ) {
        setIsViewModalOpen(false);
        setSelectedExpense(null);
      }
      loadData(true);
    }
  };

  const handleProcessExpense = async (expense, action) => {
    const expenseId = expense.id || expense._id;
    let reason = '';
    if (action === 'rejected') {
      reason = window.prompt(t('expense.enterRejectionReason'));
      if (reason === null) return;
    }
    try {
      await dispatch(
        processExpense({ id: expenseId, data: { status: action, reason } })
      ).unwrap();
      dispatch(fetchExpenseStats({ ...filters }));
    } catch (error) {
      toast.error(t('expense.messages.processError'));
    }
  };

  const handleFilterChange = useCallback((filterKey, value) => {
    setFilters((prev) => ({ ...prev, [filterKey]: value }));
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((val) => {
    setSearchTerm(val);
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((page) => setCurrentPage(page), []);

  const handlePageSizeChange = useCallback((size) => {
    setLimit(size);
    setCurrentPage(1);
  }, []);

  const statusChartConfig = {
    xAxisKey: 'name',
    areas: [{ dataKey: 'value', name: t('expense.distributionByStatus'), color: '#ec4899' }]
  };

  const categoryChartConfig = {
    colors: ['#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']
  };

  const renderCharts = () => {
    switch (activeChart) {
      case 'categories':
        return (
          <UnifiedChart
            data={categoryChartData}
            type="pie"
            config={categoryChartConfig}
            title={t('expense.distributionByCategory')}
            isRTL={isRTL}
            currentLanguage={currentLanguage}
            showLegend
            loading={chartsLoading}
          />
        );
      case 'status':
        return (
          <UnifiedChart
            data={statusChartData}
            type="curve"
            config={statusChartConfig}
            title={t('expense.distributionByStatus')}
            isRTL={isRTL}
            currentLanguage={currentLanguage}
            loading={chartsLoading}
          />
        );
      default:
        return (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <UnifiedChart
              data={statusChartData}
              type="curve"
              config={statusChartConfig}
              title={t('expense.distributionByStatus')}
              isRTL={isRTL}
              currentLanguage={currentLanguage}
              loading={chartsLoading}
            />
            <UnifiedChart
              data={categoryChartData}
              type="pie"
              config={categoryChartConfig}
              title={t('expense.distributionByCategory')}
              isRTL={isRTL}
              currentLanguage={currentLanguage}
              showLegend
              loading={chartsLoading}
            />
          </div>
        );
    }
  };

  return (
    <div className="space-y-6 py-6 px-2" dir={isRTL ? 'rtl' : 'ltr'}>
      <PageHeader
        title={t('sidebar.expenses')}
        description={t('expense.pageDescription')}
        action={
          <Button
            onClick={handleAddExpense}
            className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 shadow-lg"
          >
            <Plus className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {t('expense.addExpense')}
          </Button>
        }
        isRTL={isRTL}
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`flex flex-wrap gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
      >
        {['overview', 'categories', 'status'].map((chart) => (
          <Button
            key={chart}
            variant={activeChart === chart ? 'default' : 'outline'}
            onClick={() => setActiveChart(chart)}
            className={`transition-all duration-200 capitalize ${
              activeChart === chart
                ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {t(`common.${chart}`) || chart}
          </Button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {renderCharts()}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <ExpenseTable
          data={expenses}
          isLoading={loading}
          onView={handleViewExpense}
          onEdit={handleEditExpense}
          onDelete={(item) => handleDeleteExpense(item.id || item._id)}
          onProcess={handleProcessExpense}
          isRTL={isRTL}
          currentLanguage={currentLanguage}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          filters={filters}
          onFilterChange={handleFilterChange}
          showPagination
          currentPage={currentPage}
          pageSize={limit}
          totalItems={safePagination.totalExpenses}
          totalPages={safePagination.totalPages}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </motion.div>

      <BaseCreateModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setFormData({});
          setSelectedExpense(null);
        }}
        title={modalMode === 'add' ? t('expense.addExpense') : t('expense.editExpense')}
        description={
          modalMode === 'add'
            ? isRTL
              ? 'إضافة مصروف جديد إلى النظام'
              : 'Add a new expense to the system'
            : isRTL
            ? 'تحديث معلومات المصروف'
            : 'Update expense information'
        }
        onSubmit={handleFormSubmit}
        submitLabel={modalMode === 'add' ? t('expense.addExpense') : t('common.save')}
        isSubmitting={isSubmitting}
        type="expense"
        icon={FileText}
        gradient="from-pink-500 to-pink-600"
        isRTL={isRTL}
      >
        <ExpenseModalFields
          formData={formData}
          handleChange={handleInputChange}
          isRTL={isRTL}
          mode={modalMode}
          additionalData={{ departments: DEPARTMENTS }}
          enableMultiLanguage
        />
      </BaseCreateModal>

      <ViewExpenseModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedExpense(null);
        }}
        data={selectedExpense}
        isLoading={isDetailsLoading}
        isRTL={isRTL}
        currentLanguage={currentLanguage}
        onEdit={() => {
          setIsViewModalOpen(false);
          handleEditExpense(selectedExpense);
        }}
        onDelete={() =>
          handleDeleteExpense(selectedExpense?.id || selectedExpense?._id)
        }
      />
    </div>
  );
};

export default Expenses;