import { prisma } from "./prisma";

interface JobFilters {
  search?: string;
  remote?: string;
}

export async function getJobs(filters: JobFilters) {
  return prisma.job.findMany({
    where: {
      ...(filters.search && {
        title: {
          contains: filters.search,
        },
      }),

      ...(filters.remote && {
        remote: true,
      }),
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}
