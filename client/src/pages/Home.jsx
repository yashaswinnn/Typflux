import { useEffect, useState } from "react";
import TypingArea from "../components/TypingArea";
import ParticleBackground from "../components/ParticleBackground";

const wordBank = [
  "focus","speed","keyboard","practice","typing","accuracy","development",
  "challenge","learning","technology","future","progress","skill","effort",
  "performance","success","confidence","system","creative","design",
  "algorithm","optimize","precision","momentum","energy","strategy",
  "analysis","improve","discipline","growth","dynamic","process",
  "structure","innovation","advanced","logic","efficient","pattern",
  "consistent","mastery","training","imagination","vision","productivity",
  "intelligence","solution","network","systematic","performance","goal"
];

function Home() {

  /* ================= APP THEME ================= */
  const [theme, setTheme] = useState(
    localStorage.getItem("fastyper-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("fastyper-theme", theme);
  }, [theme]);

  /* ================= KEYBOARD THEME ================= */
  const [keyboardTheme, setKeyboardTheme] = useState("neon");

  /* ================= TYPING SYSTEM ================= */
  const [timeOption, setTimeOption] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [text, setText] = useState("");
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [stats, setStats] = useState({ wpm: 0, accuracy: 100 });
  const [customTime, setCustomTime] = useState("");

  const generateWords = (count = 60) => {
    return Array.from({ length: count }, () =>
      wordBank[Math.floor(Math.random() * wordBank.length)]
    ).join(" ");
  };

  useEffect(() => {
    setText(generateWords(60));
  }, []);

  useEffect(() => {
    let timer;
    if (isTyping && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTyping, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) setIsTyping(false);
  }, [timeLeft]);

  const handleChange = (e) => {
    if (timeLeft === 0) return;

    const value = e.target.value;
    setInput(value);

    if (!isTyping) setIsTyping(true);

    let correct = 0;
    value.split("").forEach((char, i) => {
      if (char === text[i]) correct++;
    });

    const elapsedMinutes = (timeOption - timeLeft) / 60;

    const wpm =
      elapsedMinutes > 0
        ? ((correct / 5) / elapsedMinutes).toFixed(2)
        : 0;

    const accuracy =
      value.length > 0
        ? ((correct / value.length) * 100).toFixed(2)
        : 100;

    setStats({ wpm, accuracy });

    if (value.length >= text.length - 25) {
      setText(prev => prev + " " + generateWords(30));
    }
  };

  /* ✅ FIXED restart */
  const restartTest = (newTime = timeOption) => {
    setTimeLeft(newTime);
    setInput("");
    setStats({ wpm: 0, accuracy: 100 });
    setIsTyping(false);
    setText(generateWords(60));
  };

  /* ✅ FIXED custom time */
  const applyCustomTime = () => {
    const seconds = parseInt(customTime);

    if (!seconds || seconds < 10 || seconds > 600) {
      alert("Enter time between 10 and 600 seconds");
      return;
    }

    setTimeOption(seconds);
    restartTest(seconds);
    setCustomTime("");
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden transition-all duration-500"
      style={{
        backgroundColor: "var(--bg-main)",
        color: "var(--text-main)"
      }}
    >
      <ParticleBackground />

      <div className="relative z-10">

        {/* HEADER */}
        <div className="flex justify-between items-center px-16 py-6">

          {/* Logo */}
          <div className="flex items-center gap-4">
  <img
  src="/logo.png"
  alt="TypFlux Logo"
  className="
  logo-float
    h-28 md:h-32 w-auto object-contain
    drop-shadow-[0_0_25px_var(--accent)]
    hover:scale-110
    transition-all duration-500
  "
  style={{
    filter: "drop-shadow(0 0 35px var(--accent))"
  }}
/>

  <span className="text-4xl font-extrabold tracking-widest">
    TYPFLUX
  </span>
</div>


          {/* Theme Controls */}
          <div className="flex flex-col gap-4 items-end">

            {/* App Theme */}
            <div className="flex gap-3">
              {[
                { id: "dark", label: "🌌" },
                { id: "light", label: "☀" },
                { id: "matrix", label: "🟢" },
                { id: "cyber", label: "🟣" }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    theme === t.id
                      ? "scale-110 shadow-lg"
                      : "opacity-60 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor:
                      theme === t.id
                        ? "var(--accent)"
                        : "var(--bg-panel)",
                    color: theme === t.id ? "#000" : "var(--text-main)"
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Keyboard Theme */}
            <div className="flex gap-3 items-center">
              <span className="text-sm opacity-70">Keyboard:</span>
              {["neon", "minimal", "solid", "glass"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setKeyboardTheme(mode)}
                  className={`px-3 py-1 rounded-md text-sm transition ${
                    keyboardTheme === mode
                      ? "scale-110"
                      : "opacity-60 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor:
                      keyboardTheme === mode
                        ? "var(--accent)"
                        : "var(--bg-panel)",
                    color:
                      keyboardTheme === mode
                        ? "#000"
                        : "var(--text-main)"
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="w-full px-16 pb-12 grid grid-cols-12 gap-8">

          {/* LEFT PANEL */}
          <div
            className="col-span-2 p-6 glass-panel glow-border"
            style={{ backgroundColor: "var(--bg-panel)" }}
          >
            <h2 className="mb-4 font-semibold">Timer</h2>

            {[30, 60, 120, 180].map(time => (
              <button
                key={time}
                onClick={() => {
                  setTimeOption(time);
                  restartTest(time);
                }}
                className="w-full mb-3 py-2 rounded-lg font-semibold hover:scale-105 transition"
                style={{
                  backgroundColor: "var(--bg-soft)",
                  color: "var(--text-main)"
                }}
              >
                {time}s
              </button>
            ))}

            {/* Custom Time */}
            <div className="mt-6">
              <input
                type="number"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                placeholder="Custom seconds"
                className="w-full mb-3 px-3 py-2 rounded-lg outline-none"
                style={{
                  backgroundColor: "var(--bg-soft)",
                  color: "var(--text-main)",
                  border: "1px solid var(--accent)"
                }}
              />

              <button
                onClick={applyCustomTime}
                className="w-full py-2 rounded-lg font-semibold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "#000"
                }}
              >
                Apply
              </button>
            </div>

            <button
              onClick={() => restartTest()}
              className="w-full mt-6 py-2 rounded-lg font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "#000"
              }}
            >
              Restart
            </button>
          </div>

          {/* CENTER PANEL */}
          <div
            className="col-span-8 p-8 glass-panel glow-border"
            style={{ backgroundColor: "var(--bg-panel)" }}
          >
            <TypingArea
              paragraph={text}
              input={input}
              handleChange={handleChange}
              keyboardTheme={keyboardTheme}
            />
          </div>

          {/* RIGHT PANEL */}
          <div
            className="col-span-2 p-6 glass-panel glow-border"
            style={{ backgroundColor: "var(--bg-panel)" }}
          >
            <div className="mb-6">
              <div className="text-sm opacity-70">WPM</div>
              <div className="text-3xl font-bold" style={{ color: "var(--accent)" }}>
                {stats.wpm}
              </div>
            </div>

            <div className="mb-6">
              <div className="text-sm opacity-70">Accuracy</div>
              <div className="text-3xl font-bold" style={{ color: "var(--success)" }}>
                {stats.accuracy}%
              </div>
            </div>

            <div>
              <div className="text-sm opacity-70">Time Left</div>
              <div className="text-3xl font-bold" style={{ color: "var(--danger)" }}>
                {timeLeft}s
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;
