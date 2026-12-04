
"use client";
import { useState } from "react";
import { validateContactForm } from "@/Utils/Contactvalidation";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        alert("Thank you! Your message has been received.");

        setFormData({
            name: "",
            email: "",
            message: "",
        });
    }

    return (
        <section className="contact" id="contact">
            <div className="contact-content">
                <p className="section-label">LET'S WORK TOGETHER</p>

                <h2>
                    Have a project
                    <br />
                    <span>in mind?</span>
                </h2>

                <p className="contact-description">
                    Let's turn your ideas into meaningful digital experiences.
                    Tell us about your project and let's create something great.
                </p>

                <div className="contact-email">
                    <span>START A CONVERSATION</span>
                    <h3>hello@avenixstudio.com</h3>
                </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
                <label htmlFor="name">Your Name</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="email">Email Address</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="message">Your Message</label>
                <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project..."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Send Message ↗</button>
            </form>
        </section>
    );
}
