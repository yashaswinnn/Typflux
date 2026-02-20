import { useEffect, useState } from "react";

const keys = [
  "q","w","e","r","t","y","u","i","o","p",
  "a","s","d","f","g","h","j","k","l",
  "z","x","c","v","b","n","m"," "
];

function VirtualKeyboard({ keyboardTheme }) {
  const [activeKey, setActiveKey] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      setActiveKey(e.key.toLowerCase());
    };
    const handleKeyUp = () => {
      setActiveKey(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  const getStyle = (isActive) => {
    if (keyboardTheme === "minimal") {
      return {
        backgroundColor: isActive ? "var(--accent)" : "transparent",
        color: "var(--text-main)",
        border: "1px solid var(--accent)",
        transform: isActive ? "scale(1.05)" : "scale(1)"
      };
    }

    if (keyboardTheme === "solid") {
      return {
        backgroundColor: isActive
          ? "var(--accent)"
          : "var(--bg-soft)",
        color: isActive ? "#000" : "var(--text-main)",
        transform: isActive ? "scale(1.1)" : "scale(1)"
      };
    }

    if (keyboardTheme === "glass") {
      return {
        backgroundColor: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(8px)",
        color: "var(--text-main)",
        border: "1px solid var(--accent)",
        boxShadow: isActive
          ? "0 0 15px var(--accent)"
          : "none",
        transform: isActive ? "scale(1.1)" : "scale(1)"
      };
    }

    // Default Neon
    return {
      backgroundColor: isActive
        ? "var(--keyboard-active)"
        : "var(--keyboard-bg)",
      color: isActive ? "#000" : "var(--text-main)",
      boxShadow: isActive
        ? "0 0 15px var(--keyboard-active)"
        : "0 0 5px rgba(0,0,0,0.2)",
      transform: isActive ? "scale(1.1)" : "scale(1)"
    };
  };

  return (
    <div className="mt-8 select-none">
      <div className="grid grid-cols-10 gap-3">
        {keys.map((key) => {
          const isActive = activeKey === key;

          return (
            <div
              key={key}
              className="h-12 flex items-center justify-center rounded-xl font-semibold uppercase transition-all duration-150"
              style={getStyle(isActive)}
            >
              {key === " " ? "Space" : key}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VirtualKeyboard;
