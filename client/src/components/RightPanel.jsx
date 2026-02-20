function RightPanel({ stats, timeLeft, reset }) {
  return (
    <div className="lg:w-1/4 bg-blue-900/40 p-4 rounded-2xl shadow-xl">
      <div className="mb-4 text-xl">WPM: {stats.wpm}</div>
      <div className="mb-4 text-xl">Accuracy: {stats.accuracy}%</div>
      <div className="mb-4 text-xl text-neon">Time Left: {timeLeft}s</div>

      <button
        onClick={reset}
        className="w-full p-2 bg-neon text-black rounded-lg shadow-lg hover:scale-105 transition"
      >
        Restart
      </button>

      <div className="mt-4 bg-blue-800 p-2 rounded-lg text-sm">
        Improve daily. Stay consistent.
      </div>
    </div>
  );
}

export default RightPanel;
