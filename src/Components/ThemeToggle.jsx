import { useTheme } from "../Context/Themecontext";


const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 
                 px-4 py-2 rounded-full text-sm font-medium
                 bg-black text-white dark:bg-white dark:text-black
                 shadow-lg transition-all"
    >
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
};

export default ThemeToggle;
