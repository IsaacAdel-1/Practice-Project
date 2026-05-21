import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './Footer.css';
const Footer = () => {
    return(
        <footer>
            <div className="coloums d-flex justify-content-between align-items-center">
                <div className="coloum">
                    <h2>Company</h2>
                    <div className="details">
                        <p>About Us</p>
                        <p>Contact Us</p>
                        <p>Privacy Policy</p>
                        <p>Terms of Service</p>
                        <p>Careers</p>
                    </div>
                </div>

                <div className="coloum">
                    <h2>Services</h2>
                    <div className="details">
                        <p>Web Development</p>
                        <p>App Development</p>
                        <p>SEO Services</p>
                        <p>Digital Marketing</p>
                        <p>Content Creation</p>
                    </div>
                </div>

                <div className="coloum">
                    <h2>Support</h2>
                    <div className="details">
                        <p>FAQ</p>
                        <p>Help Center</p>
                        <p>Documentation</p>
                        <p>Community</p>
                        <p>Feedback</p>
                    </div>
                </div>

                <div className="coloum">
                    <h2>Follow Us</h2>
                    <div className="details">
                        <p>Facebook</p>
                        <p>Twitter</p>
                        <p>Instagram</p>
                        <p>LinkedIn</p>
                        <p>YouTube</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;