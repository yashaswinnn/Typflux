import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import fingerDiagram from "../assets/finger.png"; // ✅ FIXED PATH

function Tutorial() {

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div
      className="min-h-screen px-10 md:px-20 py-16"
      style={{
        backgroundColor: "var(--bg-main)",
        color: "var(--text-main)"
      }}
    >

      {/* Title */}
      <h1
        className="text-4xl font-bold mb-12 text-center"
        data-aos="fade-down"
      >
        Typing Tutorial Guide
      </h1>

      <div className="space-y-16 text-lg leading-relaxed">

        {/* Introduction */}
        <section data-aos="fade-up">
          <h2 className="text-2xl font-semibold mb-4">1️⃣ Introduction</h2>
          <p>
            Typing is one of the most essential digital skills. TYPLFUX helps you
            improve your speed and accuracy through focused practice sessions.
            The key to improvement is consistency and proper technique.
          </p>
        </section>

        {/* Finger Placement */}
        <section data-aos="fade-right" className="mt-16">

          <h2 className="text-2xl font-semibold mb-4">
            2️⃣ Proper Finger Placement
          </h2>

          <p className="mb-4">
            Always place your fingers on the home row keys:
            <strong className="mx-1">A S D F</strong> (left hand) and
            <strong className="mx-1">J K L ;</strong> (right hand).
            Your thumbs should rest on the spacebar.
          </p>

          <p className="mb-8 opacity-80">
            Keep your wrists straight, maintain good posture,
            and avoid looking at the keyboard while typing.
          </p>

          {/* ✅ FIXED IMAGE SECTION */}
          <div className="flex justify-center mt-8">
            <img
              src={fingerDiagram}
              alt="Neon Finger Placement Diagram"
              className="rounded-2xl w-full max-w-5xl shadow-2xl transition-transform duration-500 hover:scale-105"
            />
          </div>

        </section>

        {/* Accuracy First */}
        <section data-aos="fade-up">
          <h2 className="text-2xl font-semibold mb-4">3️⃣ Accuracy First</h2>
          <p>
            Focus on typing correctly before increasing speed.
            Speed naturally improves when accuracy becomes consistent.
          </p>
        </section>

        {/* Speed Building */}
        <section data-aos="fade-left">
          <h2 className="text-2xl font-semibold mb-4">4️⃣ How To Increase Speed</h2>
          <ul className="list-disc ml-6 space-y-2">
            <li>Practice daily for 10–15 minutes.</li>
            <li>Maintain rhythm instead of rushing.</li>
            <li>Track your WPM progress weekly.</li>
            <li>Challenge yourself with longer time sessions.</li>
          </ul>
        </section>

        {/* Common Mistakes */}
        <section data-aos="fade-up">
          <h2 className="text-2xl font-semibold mb-4">5️⃣ Common Mistakes</h2>
          <ul className="list-disc ml-6 space-y-2">
            <li>Looking at the keyboard while typing.</li>
            <li>Typing too fast without control.</li>
            <li>Ignoring posture.</li>
            <li>Practicing irregularly.</li>
          </ul>
        </section>

        {/* Daily Plan */}
        <section data-aos="fade-up">
          <h2 className="text-2xl font-semibold mb-4">6️⃣ Recommended Daily Plan</h2>
          <p>
            • 5 minutes warm-up (slow & accurate) <br />
            • 5 minutes medium speed <br />
            • 5 minutes challenge mode <br />
            • Review your mistakes
          </p>
        </section>

      </div>
    </div>
  );
}

export default Tutorial;
