import { useTheme} from "./ContextApi/ThemeContext.jsx";

const ThemeToggle = () => {
    const {theme, toggleTheme} = useTheme()
    return (
        <button className={`px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer font-medium ${theme === 'light' ? 'bg-gray-50 text-black hover:bg-gray-100 border border-gray-300' : 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-600'}`} onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
    );
};
export default ThemeToggle;