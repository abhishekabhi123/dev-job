type JobFilterProps = {
  remote?: string;
};

const JobFilter = ({ remote }: JobFilterProps) => {
  return (
    <label className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700">
      <input
        type="checkbox"
        name="remote"
        value="true"
        defaultChecked={remote === "true"}
        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      Remote only
    </label>
  );
};

export default JobFilter;
