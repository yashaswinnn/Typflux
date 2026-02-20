function Connect() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-16"
      style={{
        backgroundColor: "var(--bg-main)",
        color: "var(--text-main)"
      }}
    >
      {/* Glass Container */}
      <div
        className="w-full max-w-3xl p-12 rounded-3xl backdrop-blur-2xl transition-all duration-500"
        style={{
          backgroundColor: "var(--bg-panel)",
          border: "1px solid var(--accent)",
          boxShadow: "0 0 40px var(--accent)"
        }}
      >
        {/* Title */}
        <h1
          className="text-4xl font-bold mb-12 text-center"
          style={{ color: "var(--accent)" }}
        >
          CONNECT 
        </h1>

        <div className="space-y-8">

          {/* Email */}
          <a
            href="mailto:yashaskamble02@gmail.com"
            className="block p-6 rounded-2xl transition hover:scale-105"
            style={{
              backgroundColor: "var(--bg-soft)",
              boxShadow: "0 0 20px var(--accent)"
            }}
          >
            <h3 className="text-xl font-semibold mb-2">📧 Email</h3>
            <p className="opacity-80 underline">
              yashaskamble02@gmail.com
            </p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/yashaswinnn"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 rounded-2xl transition hover:scale-105"
            style={{
              backgroundColor: "var(--bg-soft)",
              boxShadow: "0 0 20px var(--accent)"
            }}
          >
            <h3 className="text-xl font-semibold mb-2">💻 GitHub</h3>
            <p className="opacity-80 underline">
              github.com/yashaswinnn
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/yashaswin-m-49a80633b"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 rounded-2xl transition hover:scale-105"
            style={{
              backgroundColor: "var(--bg-soft)",
              boxShadow: "0 0 20px var(--accent)"
            }}
          >
            <h3 className="text-xl font-semibold mb-2">🌐 LinkedIn</h3>
            <p className="opacity-80 underline">
              linkedin.com/in/yashaswin-m-49a80633b
            </p>
          </a>

        </div>
      </div>
    </div>
  );
}

export default Connect;
