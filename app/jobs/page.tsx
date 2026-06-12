import JobFilter from "../components/jobs/JobFilter";
import JobSearch from "../components/jobs/JobSearch";
import JobCard from "../components/layout/JobCard";
import { getJobs } from "../lib/jobs";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    remote?: string;
  }>;
}) {
  const params = await searchParams;
  const jobs = await getJobs(params);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-10 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Browse Developer Jobs
          </h1>
          <p className="mt-2 text-gray-600">
            {jobs.length} {jobs.length === 1 ? "opening" : "openings"} available
          </p>

          <form
            action="/jobs"
            method="get"
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <JobSearch defaultValue={params.search} />
            <JobFilter remote={params.remote} />
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Search
            </button>
          </form>
        </div>

        {jobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <p className="text-lg font-medium text-gray-900">No jobs found</p>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
