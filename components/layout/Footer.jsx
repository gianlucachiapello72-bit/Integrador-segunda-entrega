import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
return (
<footer className="site-footer">
    <div className="footer-container">
        <div className="footer-logo-section">
            <img src="/src/assets/images/hero-image-footer.png" alt="Magno Fit Logo" />
            <h3>Magno Fit | Suplementos Deportivos</h3>
        </div>
        <div className="footer-social">
            <h3>Nuestras Redes Sociales</h3>
            <a href="https://www.facebook.com/magnofit" target="_blank">
                <FontAwesomeIcon icon={faFacebook} />
                Facebook
            </a>
            <a href="https://www.linkedin.com/magnofit" target="_blank">
                <FontAwesomeIcon icon={faLinkedin} />
                LinkedIn
            </a>
            <a href="https://www.twitter.com/magnofit" target="_blank">
                <FontAwesomeIcon icon={faTwitter} />
                Twitter
            </a>
        </div>
        <div className="footer-contact">
            <h3>Contactános</h3>
            <p>Email: info@magnofit.com</p>
            <p>Teléfono: +549-3425788311</p>
            <p>Dirección: 25 de Mayo 2732, Santa Fe, Argentina</p>
        </div>
    </div>
</footer>
)}
