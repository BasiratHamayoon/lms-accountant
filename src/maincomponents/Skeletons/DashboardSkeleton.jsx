import React from 'react';
import { motion } from 'framer-motion';

const Skeleton = ({ className = '', animate = true }) => (
  <div
    className={`bg-gray-200 dark:bg-gray-700 rounded ${animate ? 'animate-pulse' : ''} ${className}`}
  />
);

const StatsCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-start justify-between mb-4">
      <Skeleton className="h-4 w-24 rounded-md" />
      <Skeleton className="h-10 w-10 rounded-xl" />
    </div>
    <Skeleton className="h-8 w-32 rounded-md mb-3" />
    <Skeleton className="h-3 w-28 rounded-md" />
  </div>
);

const AreaChartSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-40 rounded-md" />
          <Skeleton className="h-3 w-24 rounded-md" />
        </div>
      </div>
      <Skeleton className="h-9 w-32 rounded-lg" />
    </div>
    <div className="h-80 relative overflow-hidden rounded-xl">
      <div className="absolute inset-0 flex flex-col justify-end">
        <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="skeletonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E5E7EB" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#E5E7EB" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="skeletonGradDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#374151" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#374151" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M0,160 C40,140 80,100 120,110 C160,120 200,80 240,70 C280,60 320,90 360,75 L400,60 L400,200 L0,200 Z"
            className="fill-gray-200 dark:fill-gray-700 animate-pulse"
          />
          <path
            d="M0,160 C40,140 80,100 120,110 C160,120 200,80 240,70 C280,60 320,90 360,75 L400,60"
            fill="none"
            className="stroke-gray-300 dark:stroke-gray-600 animate-pulse"
            strokeWidth="3"
          />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-6 pb-2">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-3 w-10 rounded" />
        ))}
      </div>
      <div className="absolute top-0 left-0 bottom-6 flex flex-col justify-between py-2 px-2">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-3 w-8 rounded" />
        ))}
      </div>
    </div>
  </div>
);

const SummaryCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-3 mb-6">
      <Skeleton className="h-10 w-10 rounded-lg" />
      <Skeleton className="h-5 w-36 rounded-md" />
    </div>
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
          <div className="flex items-center gap-3">
            <Skeleton className="h-3 w-3 rounded-full" />
            <Skeleton className="h-4 w-20 rounded-md" />
          </div>
          <Skeleton className="h-4 w-16 rounded-md" />
        </div>
      ))}
    </div>
  </div>
);

const HeaderSkeleton = () => (
  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
    <div className="space-y-3">
      <Skeleton className="h-8 w-64 rounded-lg" />
      <Skeleton className="h-4 w-48 rounded-md" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-3 w-40 rounded-md" />
      </div>
    </div>
    <div className="flex items-center gap-3">
      <Skeleton className="h-10 w-32 rounded-xl" />
    </div>
  </div>
);

const CurvedAreaSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-3 mb-6">
      <Skeleton className="h-10 w-10 rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-44 rounded-md" />
        <Skeleton className="h-3 w-32 rounded-md" />
      </div>
    </div>
    <div className="h-64 relative overflow-hidden rounded-xl">
      <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="none">
        <path
          d="M0,140 C30,130 60,100 100,90 C140,80 170,110 210,95 C250,80 280,60 320,50 C350,42 380,55 400,45 L400,180 L0,180 Z"
          className="fill-gray-200 dark:fill-gray-700 animate-pulse"
        />
        <path
          d="M0,140 C30,130 60,100 100,90 C140,80 170,110 210,95 C250,80 280,60 320,50 C350,42 380,55 400,45"
          fill="none"
          className="stroke-gray-300 dark:stroke-gray-600 animate-pulse"
          strokeWidth="2.5"
        />
        {[100, 180, 230, 300].map((cx, i) => (
          <circle key={i} cx={cx} cy={[90, 110, 95, 50][i]} r="4" className="fill-gray-300 dark:fill-gray-600 animate-pulse" />
        ))}
      </svg>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 pb-1">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-3 w-10 rounded" />
        ))}
      </div>
    </div>
  </div>
);

const RadialChartSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
    <div className="flex items-center gap-3 mb-6">
      <Skeleton className="h-10 w-10 rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-32 rounded-md" />
        <Skeleton className="h-3 w-24 rounded-md" />
      </div>
    </div>
    <div className="h-64 flex flex-col items-center justify-center gap-4">
      <div className="relative w-40 h-40">
        <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
          {[
            { r: 68, stroke: '#E5E7EB', dasharray: '220 500' },
            { r: 54, stroke: '#E5E7EB', dasharray: '170 500' },
            { r: 40, stroke: '#E5E7EB', dasharray: '130 500' },
            { r: 26, stroke: '#E5E7EB', dasharray: '90 500' },
          ].map((ring, i) => (
            <circle
              key={i}
              cx="80"
              cy="80"
              r={ring.r}
              fill="none"
              stroke={ring.stroke}
              strokeWidth="12"
              strokeDasharray={ring.dasharray}
              strokeLinecap="round"
              className="animate-pulse dark:stroke-gray-700"
            />
          ))}
        </svg>
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <Skeleton className="w-2.5 h-2.5 rounded-full" />
            <Skeleton className="h-3 w-16 rounded" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const DashboardSkeleton = ({ isRTL = false }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="space-y-6 py-6 px-2"
      dir={isRTL ? 'rtl' : 'ltr'}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <HeaderSkeleton />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        variants={itemVariants}
      >
        {[...Array(4)].map((_, i) => (
          <StatsCardSkeleton key={i} />
        ))}
      </motion.div>

      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={itemVariants}
      >
        <div className="lg:col-span-2">
          <AreaChartSkeleton />
        </div>
        <SummaryCardSkeleton />
      </motion.div>

      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <CurvedAreaSkeleton />
          </div>
          <div className="lg:col-span-2">
            <RadialChartSkeleton />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export {
  Skeleton,
  StatsCardSkeleton,
  AreaChartSkeleton,
  SummaryCardSkeleton,
  HeaderSkeleton,
  CurvedAreaSkeleton,
  RadialChartSkeleton
};

export default DashboardSkeleton;