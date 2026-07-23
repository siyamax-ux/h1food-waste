import React from 'react';

export const CardSkeleton = () => (
  <div className="animate-pulse bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/30 rounded-xl p-5 shadow-sm space-y-4">
    <div className="flex justify-between items-center">
      <div className="h-4 w-28 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
      <div className="h-8 w-8 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
    </div>
    <div className="h-8 w-16 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
    <div className="h-3 w-40 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="animate-pulse bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/30 rounded-xl p-6 shadow-sm">
    <div className="flex justify-between items-center mb-6">
      <div className="h-6 w-40 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
      <div className="flex space-x-2">
        <div className="h-9 w-24 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
        <div className="h-9 w-32 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
      </div>
    </div>
    <div className="space-y-4">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800/50 pb-3">
          <div className="flex items-center space-x-3 w-1/3">
            <div className="h-10 w-10 bg-zinc-200 dark:bg-zinc-800 rounded-lg"></div>
            <div className="space-y-2">
              <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
              <div className="h-3 w-16 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
            </div>
          </div>
          <div className="h-4 w-12 bg-zinc-200 dark:bg-zinc-800 rounded w-1/6"></div>
          <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded w-1/6"></div>
          <div className="h-6 w-16 bg-zinc-200 dark:bg-zinc-800 rounded-full w-1/6"></div>
          <div className="h-8 w-16 bg-zinc-200 dark:bg-zinc-800 rounded w-1/12"></div>
        </div>
      ))}
    </div>
  </div>
);

export const ChartSkeleton = () => (
  <div className="animate-pulse bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/30 rounded-xl p-5 shadow-sm space-y-6">
    <div className="flex justify-between items-center">
      <div className="h-5 w-36 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
      <div className="h-6 w-20 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
    </div>
    <div className="h-64 bg-zinc-100 dark:bg-zinc-800/50 rounded-lg flex items-end justify-between p-4 space-x-2">
      <div className="h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded-t"></div>
      <div className="h-24 w-full bg-zinc-200 dark:bg-zinc-800 rounded-t"></div>
      <div className="h-36 w-full bg-zinc-200 dark:bg-zinc-800 rounded-t"></div>
      <div className="h-28 w-full bg-zinc-200 dark:bg-zinc-800 rounded-t"></div>
      <div className="h-48 w-full bg-zinc-200 dark:bg-zinc-800 rounded-t"></div>
      <div className="h-32 w-full bg-zinc-200 dark:bg-zinc-800 rounded-t"></div>
    </div>
  </div>
);

export const MapSkeleton = () => (
  <div className="animate-pulse bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/30 rounded-xl p-4 shadow-sm flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 h-[550px]">
    <div className="w-full md:w-80 space-y-4">
      <div className="h-9 w-full bg-zinc-200 dark:bg-zinc-800 rounded"></div>
      <div className="h-80 md:h-[450px] bg-zinc-100 dark:bg-zinc-800/50 rounded-lg space-y-4 p-3 overflow-hidden">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="space-y-2 border-b border-zinc-200/30 pb-3">
            <div className="h-4 w-28 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
            <div className="h-3 w-40 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
            <div className="h-3 w-16 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
          </div>
        ))}
      </div>
    </div>
    <div className="flex-1 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl h-full flex items-center justify-center">
      <div className="h-12 w-12 rounded-full border-4 border-t-emerald-500 border-zinc-200 animate-spin"></div>
    </div>
  </div>
);
