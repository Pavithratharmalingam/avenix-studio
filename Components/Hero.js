
export default function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-content">

                <p className="hero-label">
                    <span className="label-dot"></span>
                    CREATIVE DIGITAL AGENCY
                </p>

                <h1>
                    Driven By <span>Creativity,</span>
                    <br />
                    Developed By
                    <br />
                    <span className="design-text">Design.</span>
                </h1>

                <p className="hero-description">
                    We help ambitious brands build meaningful
                    digital experiences through creative design
                    and innovative development.
                </p>

                <div className="hero-buttons">
                    <a href="#contact" className="primary-button">
                        Start a Project <span>↗</span>
                    </a>

                    <a href="#work" className="secondary-button">
                        Explore Our Work <span>→</span>
                    </a>
                </div>

                <div className="hero-bottom">
                    <span>DESIGN</span>
                    <span>DEVELOPMENT</span>
                    <span>INNOVATION</span>
                </div>

            </div>

            <div className="hero-animation">

                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="orbit orbit-three"></div>

                <div className="animation-circle">
                    <div className="circle-inner">
                        <span>✳</span>
                    </div>
                </div>

                <div className="floating-card card-one">
                    <span>✦</span>
                    CREATIVE
                </div>

                <div className="floating-card card-two">
                    <span>↗</span>
                    INNOVATION
                </div>

                <div className="floating-dot dot-one"></div>
                <div className="floating-dot dot-two"></div>
                <div className="floating-dot dot-three"></div>

            </div>

        </section>
    );
}
