import React, { useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@maincomponents/components/ui/tabs';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';
import MyLeavesTable from '@maincomponents/tables/MyLeavesTable';
import QuotaManager from '@maincomponents/leave/QuotaManager';

const LeaveTabs = ({
  activeTab,
  onTabChange,

  myLeaves = [],
  myLeavesLoading = false,
  myLeavesError = null,
  myLeavesPagination = { total: 0, page: 1, limit: 10, pages: 0 },
  myLeavesSearch = '',
  onMyLeavesSearchChange,
  myLeavesFilters = {},
  onMyLeavesFilterChange,
  myLeavesPage = 1,
  onMyLeavesPageChange,

  quotas = [],
  quotaLoading = false,

  pageSize = 10,
  onPageSizeChange,
  showPagination = true,

  onViewLeave,
  onEditLeave,
  onCancelLeave,
  onApplyLeave,

  isRTL = false,
  currentLanguage = 'en',
}) => {
  const { t } = useTranslation();

  const myLeavesDynamicFilters = useMemo(() => {
    const uniqueLeaveTypes = [
      ...new Set(myLeaves.map((item) => item.leaveType?.en).filter(Boolean)),
    ];
    return {
      leaveType: ['all', ...uniqueLeaveTypes],
    };
  }, [myLeaves]);

  return (
    <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className={`grid w-full grid-cols-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <TabsTrigger value="my-leaves">
            {t('leave.myLeaves')}
          </TabsTrigger>
          <TabsTrigger value="quota">
            {t('leave.quota.myQuota')}
          </TabsTrigger>
        </TabsList>

        {/* My Leaves Tab */}
        <TabsContent value="my-leaves" className="space-y-4">
          {myLeavesError ? (
            <div className="text-center py-12 text-red-500">
              {myLeavesError}
            </div>
          ) : (
            <MyLeavesTable
              isLoading={myLeavesLoading} // Passing loading state to table for skeleton
              data={myLeaves}
              onView={onViewLeave}
              onEdit={onEditLeave}
              onCancel={onCancelLeave}
              showPagination={showPagination}
              isRTL={isRTL}
              currentLanguage={currentLanguage}
              searchTerm={myLeavesSearch}
              onSearchChange={onMyLeavesSearchChange}
              filters={myLeavesFilters}
              onFilterChange={onMyLeavesFilterChange}
              pageSize={pageSize}
              currentPage={myLeavesPage}
              onPageChange={onMyLeavesPageChange}
              onPageSizeChange={onPageSizeChange}
              dynamicFilters={myLeavesDynamicFilters}
              totalRecords={myLeavesPagination.total}
              totalPages={myLeavesPagination.pages}
            />
          )}
        </TabsContent>

        {/* Quota Tab */}
        <TabsContent value="quota" className="space-y-4">
          {quotaLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
            </div>
          ) : (
            <QuotaManager
              data={quotas}
              isRTL={isRTL}
              currentLanguage={currentLanguage}
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LeaveTabs;