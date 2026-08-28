// Leave.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { Button } from '@maincomponents/components/ui/button';
import { Plus, Calendar, Loader2 } from 'lucide-react';
import PageHeader from '@maincomponents/headerbar/PageHeader';
import AccountantLeaveTabs from '@maincomponents/tabs/LeaveTabs';
import ViewLeaveModal from '@maincomponents/modal/viewModals/ViewLeaveModal';
import ApplyLeaveModalFields from '@maincomponents/modal/addEditModals/ApplyLeaveModalFields';
import BaseCreateModal from '@maincomponents/modal/addEditModals/BaseCreateModal';
import {
  accountantApplyLeave,
  accountantGetMyLeaves,
  accountantGetMyQuota,
  accountantCancelLeave,
  accountantGetLeaveDetails
} from '@redux/actions/leave';
import {
  clearLeaveErrors,
  clearLeaveSuccess,
  setSelectedLeave,
  clearSelectedLeave,
  setMyLeavesFilters,
  updateQuotaLocally
} from '@redux/slice/leave';

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

const Leave = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const initialFetchDone = useRef(false);
  const isRTL = i18n.language === 'ar';
  const currentLanguage = i18n.language;

  const leaveState = useSelector((state) => state.leave);
  const {
    myLeaves = [],
    myLeavesLoading = false,
    myLeavesError = null,
    myLeavesPagination = { total: 0, page: 1, limit: 10, pages: 0 },
    myLeavesFilters = { status: 'all', leaveType: 'all' },
    accountantQuota = null,
    quotaLoading = false,
    selectedLeave = null,
    leaveDetailsLoading = false,
    applyLeaveLoading = false,
    applyLeaveSuccess = false,
    applyLeaveError = null,
    cancelLeaveLoading = false
  } = leaveState || {};

  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'my-leaves');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [myLeavesSearch, setMyLeavesSearch] = useState('');
  const [myLeavesPage, setMyLeavesPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const debouncedSearch = useDebounce(myLeavesSearch, 500);

  const [applyFormData, setApplyFormData] = useState({
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: { en: '', ar: '' },
    attachments: []
  });

  const fetchMyLeaves = useCallback(
    (params = {}) => {
      const defaultParams = {
        page: params.page ?? myLeavesPage,
        limit: params.limit ?? pageSize,
        status: myLeavesFilters.status !== 'all' ? myLeavesFilters.status : undefined,
        leaveType:
          myLeavesFilters.leaveType !== 'all' ? myLeavesFilters.leaveType : undefined,
        search: debouncedSearch || undefined
      };
      dispatch(accountantGetMyLeaves({ ...defaultParams, ...params }));
    },
    [dispatch, myLeavesPage, pageSize, myLeavesFilters, debouncedSearch]
  );

  const fetchMyQuota = useCallback(() => {
    dispatch(accountantGetMyQuota());
  }, [dispatch]);

  useEffect(() => {
    if (!initialFetchDone.current) {
      fetchMyLeaves({ page: 1, limit: pageSize });
      fetchMyQuota();
      initialFetchDone.current = true;
    }
  }, []);

  useEffect(() => {
    if (!initialFetchDone.current) return;
    fetchMyLeaves();
  }, [myLeavesPage, myLeavesFilters, debouncedSearch, pageSize]);

  useEffect(() => {
    if (applyLeaveSuccess) {
      toast.success(
        modalMode === 'add'
          ? isRTL
            ? 'تم تقديم طلب الإجازة بنجاح'
            : 'Leave application submitted successfully'
          : isRTL
          ? 'تم تحديث الإجازة بنجاح'
          : 'Leave updated successfully'
      );
      setIsApplyModalOpen(false);
      resetApplyForm();
      dispatch(clearLeaveSuccess());
      fetchMyLeaves();
      fetchMyQuota();
    }
  }, [applyLeaveSuccess]);

  useEffect(() => {
    if (applyLeaveError) {
      toast.error(applyLeaveError);
      dispatch(clearLeaveErrors());
    }
  }, [applyLeaveError]);

  useEffect(() => {
    if (myLeavesError) {
      toast.error(myLeavesError);
      dispatch(clearLeaveErrors());
    }
  }, [myLeavesError]);

  const resetApplyForm = () => {
    setApplyFormData({
      leaveType: '',
      startDate: '',
      endDate: '',
      reason: { en: '', ar: '' },
      attachments: []
    });
    dispatch(clearSelectedLeave());
  };

  const getArabicLeaveType = (type) => {
    const typeMap = {
      sick: 'مرضية',
      casual: 'عادية',
      annual: 'سنوية',
      unpaid: 'غير مدفوعة',
      other: 'أخرى'
    };
    return typeMap[type] || 'أخرى';
  };

  const handleApplyInputChange = useCallback((field, value) => {
    setApplyFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleTabChange = useCallback((tab) => setActiveTab(tab), []);

  const handleApplyLeave = useCallback(() => {
    setModalMode('add');
    resetApplyForm();
    setIsApplyModalOpen(true);
  }, []);

  const handleEditLeave = useCallback((leave) => {
    dispatch(setSelectedLeave(leave));
    setModalMode('edit');
    setApplyFormData({
      leaveType: leave.leaveType?.en || leave.leaveType,
      startDate: leave.startDate?.split('T')[0] || '',
      endDate: leave.endDate?.split('T')[0] || '',
      reason: leave.reason || { en: leave.reasonDisplay || '', ar: '' },
      attachments: leave.attachments || []
    });
    setIsApplyModalOpen(true);
  }, [dispatch]);

  const handleViewLeave = useCallback(
    async (leave) => {
      setIsViewModalOpen(true);
      setIsDetailsLoading(true);
      dispatch(setSelectedLeave(null));
      try {
        const result = await dispatch(
          accountantGetLeaveDetails(leave._id)
        ).unwrap();
        dispatch(setSelectedLeave(result));
      } catch (error) {
        toast.error(
          isRTL ? 'فشل في تحميل تفاصيل الإجازة' : 'Failed to load leave details'
        );
        setIsViewModalOpen(false);
      } finally {
        setIsDetailsLoading(false);
      }
    },
    [dispatch, isRTL]
  );

  const handleCancelLeave = useCallback(
    async (leave) => {
      const confirmed = window.confirm(
        isRTL
          ? 'هل أنت متأكد من إلغاء الإجازة؟'
          : 'Are you sure you want to cancel this leave?'
      );
      if (confirmed) {
        try {
          await dispatch(accountantCancelLeave(leave._id)).unwrap();
          toast.success(isRTL ? 'تم إلغاء الإجازة' : 'Leave cancelled');
          const leaveType = leave.leaveType?.en || leave.leaveType;
          dispatch(
            updateQuotaLocally({
              leaveType,
              days: leave.totalDays,
              operation: 'remove_pending'
            })
          );
          fetchMyQuota();
        } catch (error) {
          toast.error(
            error || (isRTL ? 'فشل في إلغاء الإجازة' : 'Failed to cancel leave')
          );
        }
      }
    },
    [dispatch, isRTL, fetchMyQuota]
  );

  const handleMyLeavesFilterChange = useCallback(
    (filterKey, value) => {
      dispatch(setMyLeavesFilters({ [filterKey]: value }));
      setMyLeavesPage(1);
    },
    [dispatch]
  );

  const handleMyLeavesSearchChange = useCallback((value) => {
    setMyLeavesSearch(value);
    setMyLeavesPage(1);
  }, []);

  const handlePageSizeChange = useCallback((newSize) => {
    setPageSize(newSize);
    setMyLeavesPage(1);
  }, []);

  const handlePageChange = useCallback((page) => {
    setMyLeavesPage(page);
  }, []);

  const handleApplyFormSubmit = async (e) => {
    e.preventDefault();
    const startDate = new Date(applyFormData.startDate);
    const endDate = new Date(applyFormData.endDate);
    if (startDate > endDate) {
      toast.error(
        isRTL
          ? 'تاريخ الانتهاء يجب أن يكون بعد تاريخ البداية'
          : 'End date must be after start date'
      );
      return;
    }
    const leaveData = {
      leaveType: {
        en: applyFormData.leaveType,
        ar: getArabicLeaveType(applyFormData.leaveType)
      },
      startDate: applyFormData.startDate,
      endDate: applyFormData.endDate,
      reason: applyFormData.reason,
      attachments: applyFormData.attachments
    };
    if (modalMode === 'add') {
      dispatch(accountantApplyLeave(leaveData));
    } else if (selectedLeave) {
      toast.info(
        isRTL ? 'تعديل الإجازة غير متاح حالياً' : 'Leave editing is not available'
      );
    }
  };

  return (
    <div className="space-y-6 py-6 px-2" dir={isRTL ? 'rtl' : 'ltr'}>
      <PageHeader
        title={t('sidebar.leave')}
        description={t('leave.pageDescription')}
        action={
          <Button
            onClick={handleApplyLeave}
            disabled={applyLeaveLoading}
            className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 shadow-lg"
          >
            {applyLeaveLoading ? (
              <Loader2
                className={`w-4 h-4 animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`}
              />
            ) : (
              <Plus className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            )}
            {t('leave.actions.apply')}
          </Button>
        }
        isRTL={isRTL}
      />

      <AccountantLeaveTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        myLeaves={myLeaves}
        myLeavesLoading={myLeavesLoading}
        myLeavesError={myLeavesError}
        myLeavesPagination={myLeavesPagination}
        myLeavesSearch={myLeavesSearch}
        onMyLeavesSearchChange={handleMyLeavesSearchChange}
        myLeavesFilters={myLeavesFilters}
        onMyLeavesFilterChange={handleMyLeavesFilterChange}
        myLeavesPage={myLeavesPage}
        onMyLeavesPageChange={handlePageChange}
        quotas={accountantQuota ? [accountantQuota] : []}
        quotaLoading={quotaLoading}
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
        onViewLeave={handleViewLeave}
        onEditLeave={handleEditLeave}
        onCancelLeave={handleCancelLeave}
        onApplyLeave={handleApplyLeave}
        isRTL={isRTL}
        currentLanguage={currentLanguage}
      />

      <BaseCreateModal
        isOpen={isApplyModalOpen}
        onClose={() => {
          setIsApplyModalOpen(false);
          resetApplyForm();
        }}
        title={
          modalMode === 'add' ? t('leave.actions.apply') : t('leave.actions.edit')
        }
        description={
          modalMode === 'add'
            ? isRTL
              ? 'تقديم طلب إجازة جديد'
              : 'Submit a new leave application'
            : isRTL
            ? 'تعديل معلومات الإجازة'
            : 'Edit leave information'
        }
        onSubmit={handleApplyFormSubmit}
        submitLabel={
          modalMode === 'add' ? t('leave.actions.apply') : t('common.save')
        }
        isSubmitting={applyLeaveLoading}
        type="leave"
        icon={Calendar}
        gradient="from-teal-500 to-teal-600"
        isRTL={isRTL}
      >
        <ApplyLeaveModalFields
          formData={applyFormData}
          handleChange={handleApplyInputChange}
          isRTL={isRTL}
          teacherQuota={accountantQuota}
        />
      </BaseCreateModal>

      <ViewLeaveModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          dispatch(clearSelectedLeave());
        }}
        data={selectedLeave}
        isLoading={isDetailsLoading}
        isRTL={isRTL}
        currentLanguage={currentLanguage}
        onEdit={handleEditLeave}
        onCancel={handleCancelLeave}
        showActionButtons
      />
    </div>
  );
};

export default Leave;