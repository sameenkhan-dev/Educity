import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <div className="footer">

            <div className="footer-line"></div>

            <div className="footer-content">

                <p>
                    © 2024 EduCity. All rights reserved.
                </p>

                <div className="footer-links">
                    <a href="#home">Terms of Services</a>
                    <a href="#home">Privacy Policy</a>
                </div>

            </div>

        </div>
    );
};

export default Footer;