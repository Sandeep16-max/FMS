import React from "react";
import "./footer.css"; // Import the CSS file

// Data for our footer sections. This makes the component easy to update.
const footerData = [
    {
        type: "brand",
        title: "MakeMyHoliday",
        description: "Making air travel affordable and convenient for everyone.",
    },
    {
        type: "links",
        title: "Quick Links",
        items: [
            { label: "Home", href: "/" },
            { label: "Login", href: "/login" },
            { label: "Register", href: "/register" }
        ],
    },
];

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {footerData.map((section) => (
                    <div className="footer-column" key={section.title}>
                        {section.type === "brand" ? (
                            <h3 className="footer-title">{section.title}</h3>
                        ) : (
                            <h4 className="footer-subtitle">{section.title}</h4>
                        )}

                        {section.type === "brand" && (
                            <p className="footer-description">{section.description}</p>
                        )}

                        {section.type === "links" && (
                            <ul className="footer-list">
                                {section.items.map((item) => (
                                    <li key={item.label}>
                                        <a href={item.href} className="footer-link">
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {section.type === "social" && (
                            <div className="footer-socials">
                                {section.items.map((item) => (
                                    <a key={item.label} href={item.href} className="footer-link">
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} MakeMyHoliday. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
