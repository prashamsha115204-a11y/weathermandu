
const technologies = [
    {
        name: "React",
        description:
            "A JavaScript library used to create reusable components and build the application's user interface."
    },
    {
        name: "React Router",
        description:
            "Used to navigate between Home, About, and Contact pages without refreshing the browser."
    },
    {
        name: "Axios",
        description:
            "A library used to make asynchronous HTTP requests and retrieve weather information from an API."
    },
    {
        name: "Open-Meteo API",
        description:
            "Provides live weather information such as temperature, humidity, weather conditions, and wind speed."
    },
    {
        name: "Local Storage",
        description:
            "Stores user preferences such as temperature units and theme even after refreshing the browser."
    },
    {
        name: "Vite",
        description:
            "A development tool used to run the React application and build the project."
    }
];

function About() {
    return (
        <section className="content-page">

            <p className="eyebrow">ABOUT THE PROJECT</p>

            <h1>Built to make weather simple.</h1>

            <p className="page-description">
                WeatherMandu is a React-based weather application
                designed to provide current weather information
                for different cities around the world. Users can
                check temperature, humidity, weather conditions,
                and wind speed through a simple and responsive
                interface.
            </p>

            <h2>Technologies Used</h2>

            <div className="technology-grid">

                {technologies.map((technology) => (
                    <article
                        className="technology-card"
                        key={technology.name}
                    >
                        <h3>{technology.name}</h3>
                        <p>{technology.description}</p>
                    </article>
                ))}

            </div>

        </section>
    );
}

export default About;
