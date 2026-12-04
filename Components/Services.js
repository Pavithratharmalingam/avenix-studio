
import {
    FaPaintBrush,
    FaCode,
    FaMobileAlt,
    FaBullhorn
} from "react-icons/fa";

const services = [
    {
        icon: <FaPaintBrush />,
        title: "Web Design",
        description:
            "Creating modern, attractive and user-friendly website designs."
    },
    {
        icon: <FaCode />,
        title: "Web Development",
        description:
            "Building responsive and powerful websites using modern technologies."
    },
    {
        icon: <FaMobileAlt />,
        title: "App Development",
        description:
            "Developing smooth and user-friendly mobile applications."
    },
    {
        icon: <FaBullhorn />,
        title: "Digital Marketing",
        description:
            "Growing your brand through creative digital marketing strategies."
    }
];

export default function Services() {
    return (
        <section className="services" id="services">

            <div className="services-header">
                <p className="section-label">
                    WHAT WE DO
                </p>

                <h2>
                    Our <span>Services</span>
                </h2>

                <p className="services-description">
                    We provide creative digital solutions
                    to help your business grow and succeed.
                </p>
            </div>

            <div className="services-grid">

                {services.map((service, index) => (
                    <div className="service-card" key={index}>

                        <div className="service-icon">
                            {service.icon}
                        </div>

                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                        <span className="service-arrow">
                            ↗
                        </span>

                    </div>
                ))}

            </div>

        </section>
    );
}
