
import { NavLink } from "react-router-dom";

function Navbar({ unit, setUnit, theme, setTheme }) {
    return (
        <nav className="navbar">

            <NavLink to="/" className="brand">
                <span className="brand-icon">☀</span>
                WeatherMandu
            </NavLink>

            <div className="nav-links">
                <NavLink to="/" end>
                    Home
                </NavLink>

                <NavLink to="/about">
                    About
                </NavLink>

                <NavLink to="/contact">
                    Contact
                </NavLink>
            </div>

            <div className="nav-controls">

                <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    aria-label="Select temperature unit"
                    className="unit-select"
                >
                    <option value="celsius">°C</option>
                    <option value="fahrenheit">°F</option>
                </select>

                <button
                    className="theme-button"
                    onClick={() =>
                        setTheme(theme === "dark" ? "light" : "dark")
                    }
                    type="button"
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                >
                    {theme === "dark" ? "☀ Light" : "☾ Dark"}
                </button>

            </div>

        </nav>
    );
}

export default Navbar;
