type JobSearchProps = {
  defaultValue?: string;
};

const JobSearch = ({ defaultValue = "" }: JobSearchProps) => {
  return (
    <input
      type="search"
      name="search"
      defaultValue={defaultValue}
      placeholder="Search by job title..."
      className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
    />
  );
};

export default JobSearch;
