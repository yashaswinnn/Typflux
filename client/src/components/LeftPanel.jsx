function LeftPanel({
  difficulty,
  setDifficulty,
  timeOption,
  setTimeOption,
  switchParagraph,
  reset
}) {
  return (
    <div className="lg:w-1/4 bg-blue-900/40 p-4 rounded-2xl shadow-xl">
      <h2 className="mb-2 font-bold text-neon">Modes</h2>

      {["easy", "medium", "hard"].map(mode => (
        <button
          key={mode}
          onClick={() => setDifficulty(mode)}
          className="block w-full mb-2 p-2 rounded-lg bg-blue-800 hover:bg-neon hover:text-black transition"
        >
          {mode}
        </button>
      ))}

      <h2 className="mt-4 mb-2 font-bold text-neon">Timer</h2>

      {[30, 60, 120, 180].map(time => (
        <button
          key={time}
          onClick={() => {
            setTimeOption(time);
            reset();
          }}
          className="block w-full mb-2 p-2 rounded-lg bg-blue-800 hover:bg-neon hover:text-black transition"
        >
          {time}s
        </button>
      ))}

      <button
        onClick={switchParagraph}
        className="mt-4 w-full p-2 bg-neon text-black rounded-lg shadow-lg hover:scale-105 transition"
      >
        Switch Paragraph
      </button>
    </div>
  );
}

export default LeftPanel;
