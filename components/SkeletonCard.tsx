import React, { memo } from "react";

const SkeletonCard = memo(function SkeletonCard() {
  return (
    <div className="card-base overflow-hidden">
      {/* Thumbnail skeleton */}
      <div className="aspect-video skeleton" />

      <div className="p-4 flex flex-col gap-3">
        {/* Category + badge */}
        <div className="flex items-center justify-between">
          <div className="skeleton h-5 w-16 rounded-full" />
          <div className="skeleton h-5 w-12 rounded-full" />
        </div>

        {/* Title */}
        <div className="flex flex-col gap-1.5">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
        </div>

        {/* Host */}
        <div className="skeleton h-3 w-1/2 rounded" />

        {/* Tags */}
        <div className="flex gap-2 mt-1">
          <div className="skeleton h-5 w-14 rounded-md" />
          <div className="skeleton h-5 w-16 rounded-md" />
          <div className="skeleton h-5 w-12 rounded-md" />
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="skeleton h-8 w-16 rounded-xl" />
          <div className="skeleton h-8 w-16 rounded-xl" />
        </div>
        <div className="skeleton h-5 w-16 rounded" />
      </div>
    </div>
  );
});

export default SkeletonCard;
