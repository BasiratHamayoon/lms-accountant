import React from 'react';
import { Skeleton } from '@maincomponents/components/ui/skeleton';

const LeaveQuotaSkeleton = ({ isRTL = false }) => {
  return (
    <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Summary Card Skeleton */}
      <div className="w-full h-24 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm p-6 flex items-center gap-4">
         <Skeleton className="h-12 w-12 rounded-full" />
         <div className="space-y-2 flex-1">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-32" />
         </div>
         <div className="hidden md:flex gap-6">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-20" />
         </div>
      </div>

      {/* Grid Skeleton (Provided Code) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, index) => (
          <div 
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm"
          >
            {/* Header part */}
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Skeleton className="h-10 w-10 rounded-lg" />
              <div className={`flex-1 space-y-2 ${isRTL ? 'items-end' : ''} flex flex-col`}>
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
              <div className="flex flex-col items-center gap-1">
                 <Skeleton className="h-8 w-8" />
              </div>
            </div>
            
            {/* Progress Bar part */}
            <div className="space-y-3 mb-4">
              <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-3 w-8" />
              </div>
              <Skeleton className="h-3 w-full rounded-full" />
              <div className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                 <Skeleton className="h-3 w-16" />
                 <Skeleton className="h-3 w-16" />
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-16 w-full rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaveQuotaSkeleton;