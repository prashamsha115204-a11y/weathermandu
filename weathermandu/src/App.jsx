import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./App.css";

function App() {

  // Load saved preferences when the application starts
  const [unit, setUnit] = useState(() => {
    try {
      return localStorage.getItem("weathermandu-unit") || "celsius";
    } catch {
      return "celsius";
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("weathermandu-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  // Save temperature preference
  useEffect(() => {
    try {
      localStorage.setItem("weathermandu-unit", unit);
    } catch {
      console.log("Local Storage is unavailable.");
    }
  }, [unit]);

  // Save theme preference
  useEffect(() => {
    try {
      localStorage.setItem("weathermandu-theme", theme);
    } catch {
      console.log("Local Storage is unavailable.");
    }
  }, [theme]);

  return (
    <Router>

      <div className={`app ${theme}`}>

        <Navbar
          unit={unit}
          setUnit={setUnit}
          theme={theme}
          setTheme={setTheme}
        />

        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Home unit={unit} />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="*"
              element={
                <section className="content-page">
                  <h1>Page Not Found</h1>
                  <p>
                    The page you are looking for
                    does not exist.
                  </p>
                </section>
              }
            />

          </Routes>

        </main>

        <footer className="site-footer">
          <p>
            © 2026 WeatherMandu.
            Weather data powered by Open-Meteo.
          </p>
        </footer>

      </div>

    </Router>
  );
}

export default App;
