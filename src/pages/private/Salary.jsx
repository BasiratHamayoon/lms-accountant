// Salary.jsx
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchSalaryList,
  fetchSalarySummary,
  generateSalaries,
  updateSalary,
  paySalary,
  fetchSalaryDetails,
  fetchStaffList
} from '@redux/slice/salarySlice';
import { ANIMATION_CONFIG } from '@data/Constants';
import { toast } from 'sonner';
import { Button } from '@maincomponents/components/ui/button';
import { Plus, DollarSign, Users, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import PageHeader from '@maincomponents/headerbar/PageHeader';
import StatsCard from '@maincomponents/cards/StatsCard';
import ViewSalaryModal from '@maincomponents/modal/viewModals/ViewSalaryModal';
import SalaryModalFields from '@maincomponents/modal/addEditModals/SalaryModalFields';
import BaseCreateModal from '@maincomponents/modal/addEditModals/BaseCreateModal';
import PaymentHistoryFields from '@maincomponents/modal/addEditModals/PaymentHistoryFields';
import SalaryTable from '@maincomponents/tables/SalaryTable';

const DEFAULT_PAGINATION = { page: 1, limit: 10, total: 0, pages: 1 };
const DEFAULT_SUMMARY = { totalCount: 0, paidCount: 0, unpaidCount: 0, totalAmount: 0 };

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

const Salary = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const initialFetchDone = useRef(false);
  const isRTL = i18n.language === 'ar';
  const currentLanguage = i18n.language;

  const {
    salaries = [],
    summary = DEFAULT_SUMMARY,
    loading,
    actionLoading,
    detailsLoading,
    pagination = DEFAULT_PAGINATION,
    staffList = [],
    staffLoading,
    staffError
  } = useSelector((state) => state.salary);

  const safePagination = useMemo(
    () => ({ ...DEFAULT_PAGINATION, ...(pagination || {}) }),
    [pagination]
  );
  const safeSummary = useMemo(
    () => ({ ...DEFAULT_SUMMARY, ...(summary || {}) }),
    [summary]
  );

  const [selectedSalary, setSelectedSalary] = useState(null);
  const [selectedForPayment, setSelectedForPayment] = useState(null);
  const [isSalaryModalOpen, setIsSalaryModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isViewSalaryModalOpen, setIsViewSalaryModalOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [salaryFormData, setSalaryFormData] = useState({});
  const [paymentFormData, setPaymentFormData] = useState({
    amount: '',
    paymentMethod: '',
    paymentDate: new Date().toISOString().split('T')[0],
    paymentType: 'regular',
    transactionId: '',
    description: '',
    generateInvoice: true,
    sendProofToStaff: false,
    receiptFile: null
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const loadData = useCallback(
    (page = 1) => {
      const params = {
        page,
        limit: safePagination.limit,
        ...filters
      };
      if (debouncedSearchTerm) {
        params.search = debouncedSearchTerm;
      }
      dispatch(fetchSalaryList(params));
      dispatch(
        fetchSalarySummary({
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear()
        })
      );
    },
    [dispatch, safePagination.limit, filters, debouncedSearchTerm]
  );

  const loadStaffData = useCallback(async () => {
    try {
      const result = await dispatch(fetchStaffList()).unwrap();
      if (!Array.isArray(result)) {
        toast.error('Invalid staff data format');
      } else if (result.length === 0) {
        toast.warning('No staff members found');
      }
    } catch (error) {
      toast.error('Failed to load staff list');
    }
  }, [dispatch]);

  useEffect(() => {
    if (!initialFetchDone.current) {
      loadData(1);
      loadStaffData();
      initialFetchDone.current = true;
    } else {
      loadData(currentPage);
    }
  }, [debouncedSearchTerm, filters, currentPage, loadData]);

  const handleViewSalary = useCallback(
    async (salaryRow) => {
      setIsViewSalaryModalOpen(true);
      setIsDetailsLoading(true);
      setSelectedSalary(null);
      try {
        const fullDetails = await dispatch(
          fetchSalaryDetails(salaryRow.id)
        ).unwrap();
        setSelectedSalary(fullDetails);
      } catch (error) {
        toast.error(t('common.errorLoadingDetails'));
        setIsViewSalaryModalOpen(false);
      } finally {
        setIsDetailsLoading(false);
      }
    },
    [dispatch, t]
  );

  const handleSalaryInputChange = useCallback((field, value) => {
    setSalaryFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handlePaymentInputChange = useCallback((field, value) => {
    setPaymentFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleAddSalary = useCallback(() => {
    setSelectedSalary(null);
    setModalMode('add');
    setSalaryFormData({
      teacherId: '',
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear(),
      baseAmount: '',
      bonus: '',
      deductions: '',
      paymentStatus: 'unpaid',
      dueDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth() + 1,
        5
      )
        .toISOString()
        .split('T')[0],
      remarks: ''
    });
    if (staffList.length === 0) {
      toast.info('Loading staff list...');
      loadStaffData();
    }
    setIsSalaryModalOpen(true);
  }, [staffList.length, loadStaffData]);

  const handleEditSalary = useCallback(
    (salary) => {
      setSelectedSalary(salary);
      setModalMode('edit');
      const staffId =
        salary.teacher?.id?.toString() ||
        salary.teacher?._id?.toString() ||
        salary.teacherId?._id?.toString() ||
        salary.teacherId ||
        '';
      setSalaryFormData({
        teacherId: staffId,
        month: salary.month,
        year: salary.year,
        baseAmount: salary.baseAmount,
        bonus: salary.bonus,
        deductions: salary.deductions,
        paymentStatus: salary.paymentStatus,
        dueDate: salary.dueDate?.split('T')[0] || '',
        remarks: salary.remarks || ''
      });
      if (staffList.length === 0) {
        loadStaffData();
      }
      setIsSalaryModalOpen(true);
    },
    [staffList.length, loadStaffData]
  );

  const handleSalaryFormSubmit = async (e) => {
    e.preventDefault();
    if (!salaryFormData.teacherId) {
      toast.error(
        t('salary.errors.selectStaff') || 'Please select a staff member'
      );
      return;
    }
    const baseAmount = parseInt(salaryFormData.baseAmount || 0);
    const bonus = parseInt(salaryFormData.bonus || 0);
    const deductions = parseInt(salaryFormData.deductions || 0);
    const payload = {
      ...salaryFormData,
      month: parseInt(salaryFormData.month),
      year: parseInt(salaryFormData.year),
      baseAmount,
      bonus,
      deductions,
      teacherId: salaryFormData.teacherId,
      baseSalary: baseAmount
    };
    try {
      if (modalMode === 'add') {
        await dispatch(generateSalaries(payload)).unwrap();
        toast.success(t('salary.messages.createSuccess'));
      } else if (modalMode === 'edit' && selectedSalary) {
        await dispatch(
          updateSalary({ id: selectedSalary.id, data: payload })
        ).unwrap();
        toast.success(t('salary.messages.updateSuccess'));
      }
      setIsSalaryModalOpen(false);
      setSalaryFormData({});
      loadData(currentPage);
    } catch (error) {
      toast.error(t('salary.messages.error'));
    }
  };

  const handleProcessPayment = useCallback((salary) => {
    setSelectedForPayment(salary);
    const generatedId = `TRX-${new Date().getFullYear()}${(new Date().getMonth() + 1)
      .toString()
      .padStart(2, '0')}-${Math.random()
      .toString(36)
      .substring(2, 9)
      .toUpperCase()}`;
    setPaymentFormData({
      amount: salary.amount?.toString() || salary.baseAmount?.toString() || '',
      paymentMethod: 'bank-transfer',
      paymentDate: new Date().toISOString().split('T')[0],
      paymentType: 'regular',
      transactionId: generatedId,
      description: '',
      generateInvoice: true,
      sendProofToStaff: false,
      receiptFile: null
    });
    setIsPaymentModalOpen(true);
  }, []);

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    const paymentPayload = {
      ...paymentFormData,
      salaryId: selectedForPayment?.id,
      amount: parseFloat(paymentFormData.amount)
    };
    try {
      await dispatch(paySalary(paymentPayload)).unwrap();
      toast.success(t('salary.messages.paymentSuccess'));
      setIsPaymentModalOpen(false);
      setPaymentFormData({
        amount: '',
        paymentMethod: '',
        paymentDate: new Date().toISOString().split('T')[0],
        paymentType: 'regular',
        transactionId: '',
        description: '',
        generateInvoice: true,
        sendProofToStaff: false,
        receiptFile: null
      });
      setSelectedForPayment(null);
      loadData(currentPage);
    } catch (error) {
      toast.error(t('salary.messages.paymentError'));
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

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const handleRefreshStaff = useCallback(() => {
    loadStaffData();
  }, [loadStaffData]);

  const tableData = useMemo(
    () =>
      salaries.map((salary) => ({
        ...salary,
        staffName:
          salary.staffName ||
          salary.teacher?.name ||
          salary.user?.name ||
          t('common.unknownStaff'),
        staffRole:
          salary.staffRole || salary.teacher?.role || salary.user?.role || '',
        amount: salary.amount || salary.baseAmount || 0,
        month: salary.month,
        year: salary.year,
        status: salary.paymentStatus || salary.status,
        paymentDate: salary.paymentDate,
        dueDate: salary.dueDate,
        bonus: salary.bonus || 0,
        deductions: salary.deductions || 0
      })),
    [salaries, t]
  );

  const formatCurrency = useCallback(
    (amount) => {
      return new Intl.NumberFormat(isRTL ? 'ar-SA' : 'en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
      }).format(amount || 0);
    },
    [isRTL]
  );

  const statsData = useMemo(
    () => [
      {
        title: 'salary.totalSalaries',
        value: safeSummary.totalCount || 0,
        icon: Users,
        color: 'blue'
      },
      {
        title: 'salary.paidCount',
        value: safeSummary.paidCount || 0,
        icon: CheckCircle,
        color: 'green'
      },
      {
        title: 'salary.unpaidCount',
        value: safeSummary.unpaidCount || 0,
        icon: AlertCircle,
        color: 'purple'
      },
      {
        title: 'salary.totalAmount',
        value: formatCurrency(safeSummary.totalAmount),
        icon: DollarSign,
        color: 'teal'
      }
    ],
    [safeSummary, formatCurrency]
  );

  const headerActionButtons = (
    <div className="flex gap-2">
      <Button
        onClick={handleRefreshStaff}
        variant="outline"
        className="flex items-center gap-2"
        disabled={staffLoading}
      >
        <RefreshCw className={`w-4 h-4 ${staffLoading ? 'animate-spin' : ''}`} />
        {staffLoading ? t('common.loading') : t('common.refreshStaff')}
      </Button>
      <Button
        onClick={handleAddSalary}
        className="bg-gradient-to-r from-indigo-500 to-indigo-600 shadow-lg hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300"
      >
        <Plus className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
        {t('salary.addSalary')}
      </Button>
    </div>
  );

  return (
    <div className="space-y-6 py-6 px-2" dir={isRTL ? 'rtl' : 'ltr'}>
      <PageHeader
        title={t('sidebar.salary')}
        description={t('salary.pageDescription')}
        action={headerActionButtons}
        isRTL={isRTL}
      />

      {staffError && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <AlertCircle className="w-5 h-5" />
            <span>{staffError}</span>
          </div>
          <Button
            onClick={handleRefreshStaff}
            variant="outline"
            size="sm"
            className="mt-2 border-red-300 text-red-600 hover:bg-red-50"
          >
            {t('common.retry')}
          </Button>
        </div>
      )}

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
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            delay={index * ANIMATION_CONFIG.stagger.fast}
            isRTL={isRTL}
            loading={loading}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.3 }}
      >
        <SalaryTable
          data={tableData}
          loading={loading}
          onView={handleViewSalary}
          onEdit={handleEditSalary}
          onProcessPayment={handleProcessPayment}
          showPagination
          isRTL={isRTL}
          currentLanguage={currentLanguage}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          filters={filters}
          onFilterChange={handleFilterChange}
          currentPage={currentPage}
          totalPages={safePagination.pages}
          totalItems={safePagination.total}
          pageSize={safePagination.limit}
          onPageChange={handlePageChange}
        />
      </motion.div>

      <BaseCreateModal
        isOpen={isSalaryModalOpen}
        onClose={() => {
          setIsSalaryModalOpen(false);
          setSalaryFormData({});
        }}
        title={
          modalMode === 'add'
            ? t('salary.addSalary')
            : t('salary.editSalary')
        }
        onSubmit={handleSalaryFormSubmit}
        isSubmitting={actionLoading}
        type="salary"
        icon={DollarSign}
        isRTL={isRTL}
      >
        <SalaryModalFields
          formData={salaryFormData}
          handleChange={handleSalaryInputChange}
          isRTL={isRTL}
          currentLanguage={currentLanguage}
          staffList={staffList}
          staffLoading={staffLoading}
          onRefreshStaff={handleRefreshStaff}
        />
      </BaseCreateModal>

      <BaseCreateModal
        isOpen={isPaymentModalOpen}
        onClose={() => {
          setIsPaymentModalOpen(false);
          setSelectedForPayment(null);
        }}
        title={t('salary.processPayment')}
        onSubmit={handlePaymentSubmit}
        isSubmitting={actionLoading}
        type="payment"
        icon={DollarSign}
        gradient="from-green-500 to-green-600"
        isRTL={isRTL}
      >
        <PaymentHistoryFields
          formData={paymentFormData}
          handleChange={handlePaymentInputChange}
          isRTL={isRTL}
          salaryData={selectedForPayment}
        />
      </BaseCreateModal>

      <ViewSalaryModal
        isOpen={isViewSalaryModalOpen}
        onClose={() => {
          setIsViewSalaryModalOpen(false);
          setSelectedSalary(null);
        }}
        data={selectedSalary}
        isLoading={isDetailsLoading}
        isRTL={isRTL}
        currentLanguage={currentLanguage}
        onEdit={() => {
          setIsViewSalaryModalOpen(false);
          handleEditSalary(selectedSalary);
        }}
        onProcessPayment={() => {
          setIsViewSalaryModalOpen(false);
          handleProcessPayment(selectedSalary);
        }}
      />
    </div>
  );
};

export default Salary;