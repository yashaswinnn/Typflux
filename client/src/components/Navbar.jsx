import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div
      className="flex justify-center gap-10 py-4 text-lg font-semibold"
      style={{
        backgroundColor: "var(--bg-panel)",
        color: "var(--text-main)",
        borderBottom: "1px solid var(--accent)"
      }}
    >
      <NavLink to="/" className={({ isActive }) =>
        isActive ? "text-cyan-400 scale-110" : "opacity-70 hover:opacity-100"
      }>
        Home
      </NavLink>

      <NavLink to="/tutorial" className={({ isActive }) =>
        isActive ? "text-cyan-400 scale-110" : "opacity-70 hover:opacity-100"
      }>
        Tutorial
      </NavLink>

      <NavLink to="/how-to-use" className={({ isActive }) =>
        isActive ? "text-cyan-400 scale-110" : "opacity-70 hover:opacity-100"
      }>
        How To Use
      </NavLink>

      <NavLink to="/contact" className={({ isActive }) =>
        isActive ? "text-cyan-400 scale-110" : "opacity-70 hover:opacity-100"
      }>
        Contact
      </NavLink>
    </div>
  );
}

export default Navbar;
