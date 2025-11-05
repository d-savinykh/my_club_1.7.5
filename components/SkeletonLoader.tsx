import React from 'react';

interface SkeletonLoaderProps {
    type: 'review' | 'direction';
}

const ReviewSkeleton: React.FC = () => (
     <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100/50">
        <div className="animate-pulse flex items-start">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0" />
          <div className="ml-4 w-full">
             <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
             <div className="h-3 bg-gray-200 rounded w-1/4"></div>
          </div>
        </div>
        <div className="animate-pulse mt-3 space-y-2">
            <div className="h-3 bg-gray-200 rounded w-full"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
        </div>
    </div>
);

const DirectionSkeleton: React.FC = () => (
     <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100/80">
        <div className="animate-pulse bg-gray-200 h-32 w-full"></div>
        <div className="p-4 space-y-3 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-3 bg-gray-200 rounded w-full"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
         <div className="p-4 space-y-4 border-t">
            <div className="animate-pulse bg-gray-100 rounded-xl p-4 space-y-3">
                 <div className="flex justify-between items-center">
                    <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                 </div>
                 <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
         </div>
    </div>
);


export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ type }) => {
    if (type === 'direction') {
        return <DirectionSkeleton />;
    }
    return <ReviewSkeleton />;
};