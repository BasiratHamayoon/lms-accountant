import React from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Skeleton } from '../components/ui/skeleton';

const ViewModalSkeleton = ({
  isRTL = false,
  headerGradient = 'from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20',
  sections = 2,
  showLanguageSection = true
}) => {
  return (
    <div className="space-y-6">
      <Card className={`border-0 shadow-lg bg-gradient-to-br ${headerGradient}`}>
        <CardContent className="p-6">
          <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Skeleton className="h-24 w-24 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-3 pt-1">
              <div className={`flex items-center gap-3 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-7 w-48" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton className="h-4 w-56" />
              <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Skeleton className="h-4 w-44" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-36" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {Array.from({ length: sections }).map((_, sectionIndex) => (
        <Card key={sectionIndex} className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Skeleton className="h-5 w-5 rounded" />
              <Skeleton className="h-5 w-36" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="space-y-2">
                  <Skeleton className="h-3 w-24" />
                  {sectionIndex === 1 ? (
                    <Skeleton className="h-6 w-28 rounded-full" />
                  ) : (
                    <Skeleton className="h-5 w-40" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {showLanguageSection && (
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Skeleton className="h-5 w-5 rounded" />
              <Skeleton className="h-5 w-44" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((item) => (
                <div key={item} className="space-y-2">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-5 w-36" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ViewModalSkeleton;