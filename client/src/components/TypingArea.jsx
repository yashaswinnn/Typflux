import VirtualKeyboard from "./VirtualKeyboard";

function TypingArea({
  paragraph,
  input,
  handleChange,
  keyboardTheme
}) {

  return (
    <div className="w-full">

      {/* AI Coach */}
      <div
        className="mb-6 text-lg font-semibold"
        style={{ color: "var(--accent)" }}
      >
        AI Coach: Keep your rhythm steady.
      </div>

      {/* Paragraph Display */}
      <div
        className="mb-8 text-xl leading-relaxed tracking-wide"
        style={{
          minHeight: "120px",
          lineHeight: "1.8"
        }}
      >
        {paragraph.split("").map((char, index) => {

          let style = {};

          // Correct / Incorrect characters
          if (index < input.length) {
            style = {
              color:
                char === input[index]
                  ? "var(--success)"
                  : "var(--danger)"
            };
          }

          // Current typing cursor
          else if (index === input.length) {
            style = {
              borderBottom: `2px solid var(--accent)`
            };
          }

          return (
            <span key={index} style={style}>
              {char}
            </span>
          );
        })}
      </div>

      {/* Hidden Typing Input */}
      <textarea
        value={input}
        onChange={handleChange}
        placeholder="Start typing..."
        className="w-full p-4 rounded-xl outline-none transition-all duration-300 resize-none"
        rows={3}
        style={{
          backgroundColor: "var(--bg-soft)",
          color: "var(--text-main)",
          border: "1px solid var(--accent)",
          boxShadow: "0 0 10px var(--accent)"
        }}
      />

      {/* Virtual Keyboard */}
      <VirtualKeyboard keyboardTheme={keyboardTheme} />

    </div>
  );
}

export default TypingArea;
