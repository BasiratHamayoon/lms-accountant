import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useTranslation } from 'react-i18next';
import { DollarSign, History } from 'lucide-react';
import SalaryTable from '../tables/SalaryTable';
import PaymentHistoryTable from '../tables/PaymentHistoryTable';
import { ANIMATION_CONFIG } from '../../data/Constants';

const SalaryTabs = ({
  activeTab,
  onTabChange,
  salaries = [],
  paymentHistory = [],
  loading = false,
  pagination,
  onViewSalary,
  onEditSalary,
  onDeleteSalary,
  onProcessPayment,
  onViewPayment,
  onEditPayment,
  onDeletePayment,
  onPageChange,
  isRTL = false,
  currentLanguage = 'en'
}) => {
  const { t } = useTranslation();
  
  const [salarySearch, setSalarySearch] = useState('');
  const [historySearch, setHistorySearch] = useState('');
  const [salaryFilters, setSalaryFilters] = useState({});
  const [historyFilters, setHistoryFilters] = useState({});

  const handleSalaryFilterChange = (filterKey, value) => {
    setSalaryFilters(prev => ({ ...prev, [filterKey]: value }));
  };

  const handleHistoryFilterChange = (filterKey, value) => {
    setHistoryFilters(prev => ({ ...prev, [filterKey]: value }));
  };

  const tableData = useMemo(() => {
    if (activeTab === 'salaries') {
      return salaries.map(salary => ({
        ...salary,
        staffName: salary.staffName || salary.teacher?.name || salary.user?.name || t('common.unknownStaff'),
        staffRole: salary.staffRole || salary.teacher?.role || salary.user?.role || '',
        amount: salary.amount || salary.baseAmount || 0,
        month: salary.month,
        year: salary.year,
        status: salary.paymentStatus || salary.status,
        paymentDate: salary.paymentDate,
        dueDate: salary.dueDate,
        bonus: salary.bonus || 0,
        deductions: salary.deductions || 0
      }));
    }
    return paymentHistory;
  }, [salaries, paymentHistory, activeTab, t]);

  return (
    <Tabs 
      value={activeTab} 
      onValueChange={onTabChange} 
      className="space-y-6"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: 0.3,
          duration: ANIMATION_CONFIG?.duration?.normal || 0.3,
          ease: ANIMATION_CONFIG?.ease?.smooth || 'easeOut'
        }}
      >
        <TabsList className={`grid grid-cols-2 w-full ${isRTL ? 'flex-row-reverse' : ''}`}>
          <TabsTrigger 
            value="salaries" 
            className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <DollarSign className="w-4 h-4" />
            {t('sidebar.salary')}
          </TabsTrigger>
          <TabsTrigger 
            value="history" 
            className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <History className="w-4 h-4" />
            {t('salary.paymentHistory')}
          </TabsTrigger>
        </TabsList>
      </motion.div>
      
      <TabsContent value="salaries" className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.4,
            duration: ANIMATION_CONFIG?.duration?.normal || 0.3,
            ease: ANIMATION_CONFIG?.ease?.smooth || 'easeOut'
          }}
          className="col-span-full"
        >
          <SalaryTable
            data={tableData}
            loading={loading}
            onView={onViewSalary}
            onEdit={onEditSalary}
            onDelete={onDeleteSalary}
            onProcessPayment={onProcessPayment}
            showPagination={true}
            isRTL={isRTL}
            currentLanguage={currentLanguage}
            searchTerm={salarySearch}
            onSearchChange={setSalarySearch}
            filters={salaryFilters}
            onFilterChange={handleSalaryFilterChange}
            currentPage={pagination?.page || 1}
            totalPages={pagination?.pages || 1}
            onPageChange={onPageChange}
          />
        </motion.div>
      </TabsContent>
      
      <TabsContent value="history" className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.4,
            duration: ANIMATION_CONFIG?.duration?.normal || 0.3,
            ease: ANIMATION_CONFIG?.ease?.smooth || 'easeOut'
          }}
          className="col-span-full"
        >
          <PaymentHistoryTable
            data={paymentHistory}
            loading={loading}
            onView={onViewPayment}
            onEdit={onEditPayment}
            onDelete={onDeletePayment}
            showPagination={true}
            isRTL={isRTL}
            currentLanguage={currentLanguage}
            searchTerm={historySearch}
            onSearchChange={setHistorySearch}
            filters={historyFilters}
            onFilterChange={handleHistoryFilterChange}
            currentPage={pagination?.page || 1}
            totalPages={pagination?.pages || 1}
            onPageChange={onPageChange}
          />
        </motion.div>
      </TabsContent>
    </Tabs>
  );
};

export default SalaryTabs;