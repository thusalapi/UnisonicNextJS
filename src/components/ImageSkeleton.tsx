import React from "react";

interface ImageSkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}

const ImageSkeleton: React.FC<ImageSkeletonProps> = ({
  className = "",
  width = "100%",
  height = "100%",
}) => {
  return (
    <div
      className={`bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer ${className}`}
      style={{ width, height }}
    >
      <div className="w-full h-full bg-gray-200/50 animate-pulse"></div>
    </div>
  );
};

export default ImageSkeleton;
