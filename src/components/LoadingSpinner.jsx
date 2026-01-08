import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center w-full min-h-[200px]">
      <div className="w-12 h-12 border-4 border-gray-200 rounded-full border-t-primary animate-spin"></div>
    </div>
  );
};

export default LoadingSpinner;
