import React from "react";

const HeroSection = () => {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-100 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center">
          <p className="text-8xl font-bold text-gray-800">Find your next</p>
          <p className="text-8xl font-bold text-blue-500">Developer Job</p>
          <p className="text-gray-600">
            Discover the best developer jobs and apply for your dream job.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
