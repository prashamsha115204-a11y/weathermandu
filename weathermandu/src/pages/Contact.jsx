
import { useState } from "react";

function Contact() {

    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();

        setSubmitted(true);
        event.target.reset();
    }

    return (
        <section className="content-page contact-page">

            <p className="eyebrow">GET IN TOUCH</p>

            <h1>Contact Us</h1>

            <p className="page-description">
                Have any questions or suggestions about
                WeatherMandu? Send us a message using the
                form below.
            </p>

            <form
                className="contact-form"
                onSubmit={handleSubmit}
            >

                <div className="form-group">
                    <label htmlFor="contact-name">
                        Name
                    </label>

                    <input
                        type="text"
                        id="contact-name"
                        name="name"
                        placeholder="Enter your name"
                        autoComplete="name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="contact-email">
                        Email
                    </label>

                    <input
                        type="email"
                        id="contact-email"
                        name="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="contact-message">
                        Message
                    </label>

                    <textarea
                        id="contact-message"
                        name="message"
                        rows="5"
                        placeholder="Write your message..."
                        required
                    />
                </div>

                <button type="submit" className="submit-button">
                    Send Message
                </button>

                {submitted && (
                    <p className="success-message" role="status">
                        Thank you! Your message has been received.
                    </p>
                )}

            </form>

            <p className="form-note">
                Note: This is a demonstration form and does
                not send information to a backend server.
            </p>

        </section>
    );
}

export default Contact;
