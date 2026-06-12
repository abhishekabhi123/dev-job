import React from "react";
import { prisma } from "@/app/lib/prisma";
import JobCard from "./JobCard";

const FeaturedJobs = async () => {
  const jobs = await prisma.job.findMany({
    where: {
      featured: true,
    },
  });

  const recentJobs = await prisma.job.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 3,
  });
  return (
    <section className="w-full bg-white py-16">
      <div className="container mx-auto px-4 ">
        <h2 className="text-2xl font-bold text-gray-800">Featured Jobs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mt-10">Recent Jobs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;
