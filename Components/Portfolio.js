
const projects = [
    {
        number: "01",
        category: "E-COMMERCE",
        title: "PriceWise",
        description:
            "A smart product price comparison platform with a clean shopping experience.",
        tech: "React.js · CSS · Firebase",
        color: "project-one",
        image: "/Images/project1.png",
    },
    {
        number: "02",
        category: "WEB APPLICATION",
        title: "Employee Management",
        description:
            "A simple and efficient platform to manage employee information and teams.",
        tech: "HTML · CSS · JavaScript",
        color: "project-two",
        image: "/Images/project2.png",
    },
    {
        number: "03",
        category: "BUSINESS WEBSITE",
        title: "Coworking Space",
        description:
            "A modern responsive website designed for a collaborative workspace brand.",
        tech: "HTML · CSS · JavaScript",
        color: "project-three",
        image: "/Images/project3.png",
    },
    {
        number: "04",
        category: "FOOD DELIVERY",
        title: "Foodie",
        description:
            "A modern food ordering platform with an intuitive interface for exploring restaurants and ordering food.",
        tech: "React.js · CSS · JavaScript",
        color: "project-four",
        image: "/Images/project4.png",
    },
];

export default function Portfolio() {
    return (
        <section className="portfolio" id="work">
            <div className="portfolio-heading">
                <div>
                    <p className="section-label">SELECTED PROJECTS</p>
                    <h2>
                        Work that speaks
                        <br />
                        <span>for itself.</span>
                    </h2>
                </div>

                <p className="portfolio-intro">
                    A selection of digital experiences built with creativity,
                    purpose and attention to detail.
                </p>
            </div>

            <div className="portfolio-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.number}>
                        <div className={`project-visual ${project.color}`}>
                            <img
                                src={project.image}
                                alt={`${project.title} project thumbnail`}
                                className="project-thumbnail"
                            />
                            <span className="project-number">
                                {project.number}
                            </span>
                        </div>

                        <div className="project-details">
                            <p className="project-category">
                                {project.category}
                            </p>
                            <h3>{project.title}</h3>
                            <p className="project-description">
                                {project.description}
                            </p>
                            <div className="project-footer">
                                <span>{project.tech}</span>
                                <span className="project-link">↗</span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
