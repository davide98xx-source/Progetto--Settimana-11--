import { createContext, useContext, useEffect, useState } from "react";

const THEME_KEY = "theme";

const ThemeContext = createContext(null);

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch (error) {
    console.error("Impossibile leggere il tema dal localStorage", error);
  }
  return "dark"; // tema predefinito
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  // applica il tema alla pagina e lo salva ad ogni cambio
  useEffect(() => {
    // data-theme per i nostri colori, data-bs-theme per i componenti di Bootstrap
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-bs-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error("Impossibile salvare il tema nel localStorage", error);
    }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme va usato dentro un ThemeProvider");
  return context;
};