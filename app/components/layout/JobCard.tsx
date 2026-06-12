import { Job } from "@/app/generated/prisma/index.d";
import Link from "next/link";

type JobCardProps = {
  job: Job;
};

function formatSalary(min: number, max: number) {
  const toLpa = (value: number) => Math.round(value / 100000);
  return `₹${toLpa(min)}–${toLpa(max)} LPA`;
}

function formatLabel(value: string) {
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const JobCard = ({ job }: JobCardProps) => {
  const skills = job.skills.split(",").map((skill) => skill.trim()).filter(Boolean);

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
            {job.company.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-500">{job.company}</p>
            <h3 className="truncate text-lg font-semibold text-gray-900 group-hover:text-blue-600">
              {job.title}
            </h3>
          </div>
        </div>
        {job.featured && (
          <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
            Featured
          </span>
        )}
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {job.remote && (
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            Remote
          </span>
        )}
        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
          {formatLabel(job.employmentType)}
        </span>
        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
          {formatLabel(job.experienceLevel)}
        </span>
      </div>

      <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-gray-600">
        {job.description}
      </p>

      {skills.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700"
            >
              {skill}
            </span>
          ))}
          {skills.length > 3 && (
            <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
              +{skills.length - 3} more
            </span>
          )}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
        <span className="text-gray-500">{job.location}</span>
        <span className="font-semibold text-gray-900">
          {formatSalary(job.salaryMin, job.salaryMax)}
        </span>
      </div>
    </Link>
  );
};

export default JobCard;
