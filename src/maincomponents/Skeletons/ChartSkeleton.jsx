// ChartSkeleton.jsx
import React from 'react';
import { Skeleton } from '../components/ui/skeleton';
import { Card, CardContent, CardHeader } from '../components/ui/card';

const ChartSkeleton = ({ type = 'curve', isRTL = false, className = '' }) => {
  return (
    <Card className={`border-0 shadow-lg bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/80 backdrop-blur-sm ${className}`}>
      <CardHeader className="pb-4">
        <Skeleton className={`h-6 w-48 ${isRTL ? 'ml-auto' : ''}`} />
      </CardHeader>
      <CardContent className="p-6">
        {type === 'pie' || type === 'donut' ? (
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="relative">
              <Skeleton className="h-[200px] w-[200px] rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Skeleton className="h-[120px] w-[120px] rounded-full bg-background" />
              </div>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <Skeleton className="h-3 w-3 rounded-sm" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))}
            </div>
          </div>
        ) : type === 'bar' ? (
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-2 h-[250px]">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                <Skeleton
                  key={i}
                  className="w-full"
                  style={{
                    height: `${Math.random() * 60 + 40}%`,
                    minHeight: '40%'
                  }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between gap-2 pt-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                <Skeleton key={i} className="h-3 w-8" />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative h-[250px] w-full">
              <div className="absolute inset-0 flex items-end">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 400 200"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="skeletonGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--muted))" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="hsl(var(--muted))" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,160 C40,140 60,100 100,90 C140,80 160,120 200,100 C240,80 260,60 300,50 C340,40 360,70 400,60 L400,200 L0,200 Z"
                    fill="url(#skeletonGrad)"
                    className="animate-pulse"
                  />
                  <path
                    d="M0,160 C40,140 60,100 100,90 C140,80 160,120 200,100 C240,80 260,60 300,50 C340,40 360,70 400,60"
                    fill="none"
                    stroke="hsl(var(--muted-foreground) / 0.3)"
                    strokeWidth="2"
                    className="animate-pulse"
                  />
                </svg>
              </div>
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between py-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-3 w-8" />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 pl-10">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                <Skeleton key={i} className="h-3 w-8" />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ChartSkeleton;