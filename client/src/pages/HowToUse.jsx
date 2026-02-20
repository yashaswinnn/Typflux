import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function HowToUse() {

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <div
      className="min-h-screen px-6 md:px-20 py-16"
      style={{
        backgroundColor: "var(--bg-main)",
        color: "var(--text-main)"
      }}
    >

      {/* PAGE TITLE */}
      <h1
        className="text-4xl font-bold text-center mb-16"
        data-aos="fade-down"
        style={{ color: "var(--accent)" }}
      >
        How To Use TYPFLUX
      </h1>

      <div className="space-y-20 text-lg leading-relaxed">

        {/* STEP 1 */}
        <section data-aos="fade-up">
          <h2 className="text-2xl font-semibold mb-4">
            1️⃣ Choose Your Time
          </h2>
          <p>
            Select a timer option like 30s, 60s, 120s, or set your own custom time.
            The countdown will begin as soon as you start typing.
          </p>
        </section>

        {/* STEP 2 */}
        <section data-aos="fade-right">
          <h2 className="text-2xl font-semibold mb-4">
            2️⃣ Start Typing
          </h2>
          <p>
            Click inside the typing box and begin typing the words shown above.
            Focus on accuracy first — speed will naturally improve.
          </p>
        </section>

        {/* STEP 3 */}
        <section data-aos="fade-left">
          <h2 className="text-2xl font-semibold mb-4">
            3️⃣ Track Your Performance
          </h2>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>WPM</strong> – Words per minute speed</li>
            <li><strong>Accuracy</strong> – Correct typing percentage</li>
            <li><strong>Time Left</strong> – Remaining test duration</li>
          </ul>
        </section>

        {/* STEP 4 */}
        <section data-aos="fade-up">
          <h2 className="text-2xl font-semibold mb-4">
            4️⃣ Change Themes
          </h2>
          <p>
            Use the theme selector at the top to switch between:
          </p>
          <ul className="list-disc ml-6 space-y-2">
            <li>🌌 Dark Neon</li>
            <li>☀ Light Mode</li>
            <li>🟢 Matrix Mode</li>
            <li>🟣 Purple Cyber</li>
          </ul>
          <p className="mt-2">
            You can also change the keyboard style separately.
          </p>
        </section>

        {/* STEP 5 */}
        <section data-aos="zoom-in">
          <h2 className="text-2xl font-semibold mb-4">
            5️⃣ Restart Anytime
          </h2>
          <p>
            Click the restart button to generate new words and reset your timer.
          </p>
        </section>

        {/* PRO TIPS */}
        <section data-aos="fade-up">
          <h2 className="text-2xl font-semibold mb-6">
            💡 Pro Tips
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: "var(--bg-panel)",
                boxShadow: "0 0 20px var(--accent)"
              }}
            >
              🎯 Focus on accuracy before speed.
            </div>

            <div
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: "var(--bg-panel)",
                boxShadow: "0 0 20px var(--accent)"
              }}
            >
              🧠 Practice daily for 10–15 minutes.
            </div>

            <div
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: "var(--bg-panel)",
                boxShadow: "0 0 20px var(--accent)"
              }}
            >
              👀 Avoid looking at the keyboard.
            </div>

            <div
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: "var(--bg-panel)",
                boxShadow: "0 0 20px var(--accent)"
              }}
            >
              ⚡ Increase time gradually as you improve.
            </div>

          </div>
        </section>

        {/* QUICK START */}
        <section className="text-center mt-16" data-aos="zoom-in">
          <h2 className="text-2xl font-semibold mb-6">
            🚀 Ready To Practice?
          </h2>

          <button
            onClick={() => window.location.href = "/"}
            className="px-8 py-4 rounded-xl font-semibold text-lg transition hover:scale-105"
            style={{
              backgroundColor: "var(--accent)",
              color: "#000",
              boxShadow: "0 0 20px var(--accent)"
            }}
          >
            Start Typing Now
          </button>
        </section>

      </div>
    </div>
  );
}

export default HowToUse;
