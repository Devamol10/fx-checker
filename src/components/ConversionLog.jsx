export default function ConversionLog({ logs, setLogs }) {

  function handleDelete(index) {
    const updated = logs.filter((_, i) => i !== index);
    setLogs(updated);
    localStorage.setItem("fx-logs", JSON.stringify(updated));
  }

  function handleClearAll() {
    setLogs([]);
    localStorage.removeItem("fx-logs");
  }

  function timeAgo(dateStr) {
    const now = new Date();
    const then = new Date(dateStr);
    const diffMs = now - then;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSecs < 60) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  }

  if (logs.length === 0) {
    return (
      <div className="bg-[#1a1b23] p-10 rounded-2xl border border-gray-800 mt-4 text-center">
        <p className="text-4xl mb-4">📋</p>
        <h3 className="text-xl font-bold text-white mb-2">No Conversions Logged</h3>
        <p className="text-gray-400 text-sm">
          Use the LOG CONVERSION button in the converter to record your conversions here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1b23] p-6 rounded-2xl border border-gray-800 mt-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white">Conversion History</h3>
        <button
          onClick={handleClearAll}
          className="text-red-400 hover:text-red-300 text-sm font-semibold transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-3">
        {logs.map((log, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-[#24252f] p-4 rounded-xl border border-gray-700"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                <img
                  src={`/assets/images/flags/${log.from.substring(0, 2).toLowerCase()}.webp`}
                  alt="flag"
                  className="w-6 h-6 rounded-full object-cover border-2 border-[#24252f]"
                  onError={(e) => (e.target.style.display = "none")}
                />
                <img
                  src={`/assets/images/flags/${log.to.substring(0, 2).toLowerCase()}.webp`}
                  alt="flag"
                  className="w-6 h-6 rounded-full object-cover border-2 border-[#24252f]"
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>
              <div>
                <p className="font-semibold text-white">
                  {log.fromAmount} {log.from} → {log.toAmount} {log.to}
                </p>
                <p className="text-xs text-gray-500">{timeAgo(log.timestamp)}</p>
              </div>
            </div>

            <button
              onClick={() => handleDelete(index)}
              className="text-gray-500 hover:text-red-400 text-lg transition-colors"
              title="Delete"
            >
              🗑
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
