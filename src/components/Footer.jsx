import React from "react";

const Footer = () => {
    return (
        <footer className="dashboard-footer">
            <div className="footer-container">
                <div className="footer-left">
                    <span className="footer-brand">Go Business</span>
                </div>
                <div>
                    <nav className="footer-nav" aria-label="Footer">
                        <a href="#about" className="footer-link">
                            About
                        </a>
                        <a href="#Contact" className="footer-link">
                            Contact
                        </a>
                        <a href="#privacy" className="footer-link">
                            Privacy
                        </a>
                        <a href="#Terms" className="footer-link">
                            Terms
                        </a>
                    </nav>
                </div>
                <div className="footer-right">
                    <span className="footer-copyright">
                        © 2024 Go Business, Inc.
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
