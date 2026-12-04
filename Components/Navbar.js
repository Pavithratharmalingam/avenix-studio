import ThemeToggle from "@/Components/ThemeToggle";

export default function Navbar() {
    return (
        <nav className="navbar">
            <a href="#home" className="logo">
                AVENIX<span>.</span>
            </a>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                <a href="#work">Our Work</a>
                <a href="#contact">Contact</a>
            </div>

            <div className="nav-actions">
                <ThemeToggle />
                <a href="#contact" className="nav-button">
                    Let's Talk ↗
                </a>
            </div>
        </nav>
    );
}