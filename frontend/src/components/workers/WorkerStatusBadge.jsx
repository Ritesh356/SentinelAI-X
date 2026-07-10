function WorkerStatusBadge({ status }) {
  const styles = {
    Safe: "bg-green-500/20 text-green-400",
    Warning: "bg-yellow-500/20 text-yellow-400",
    Critical: "bg-red-500/20 text-red-400",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${
        styles[status] || "bg-gray-500/20 text-gray-300"
      }`}
    >
      {status}
    </span>
  );
}

export default WorkerStatusBadge;