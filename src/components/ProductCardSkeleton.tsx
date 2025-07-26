import React from "react";

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
      {/* Image skeleton */}
      <div className="relative w-full h-64 bg-gray-200">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer"></div>
      </div>
      
      {/* Content skeleton */}
      <div className="p-6">
        {/* Title skeleton */}
        <div className="h-6 bg-gray-200 rounded mb-2 animate-pulse"></div>
        
        {/* Price skeleton */}
        <div className="h-5 bg-gray-200 rounded w-1/3 animate-pulse"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
