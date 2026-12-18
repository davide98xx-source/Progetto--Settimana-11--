import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Passa al tema chiaro" : "Passa al tema scuro";

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} title={label} aria-label={label}>
      <i className={`bi ${isDark ? "bi-sun-fill" : "bi-moon-fill"}`}></i>
    </button>
  );
};

export default ThemeToggle;