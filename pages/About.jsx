import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "../pages/pages-styles/About.css"
import { faWarning } from "@fortawesome/free-solid-svg-icons"
import { faInstagram } from "@fortawesome/free-brands-svg-icons"

export default function About() {
    return (
        <main className="about-page">
            <div className="about-container">
                <h1>Acerca de Magno Fit</h1>
                <p>
                    Este proyecto surge con la idea de tener un emprendimiento de venta de
            suplementos deportivos que ofrezca productos de alta calidad y un servicio
            excepcional personalizado para cada cliente que nos elija. Me gusta mucho
            la historia, por lo que el nombre está inspirado en Alejandro Magno, el
            mayor conquistador de la historia que siempre desafió los límites y
            adversidades que se presentaban.
        </p>
        <h1>Desarrollo Full Stack</h1>
        <p>
            Mi nombre es Gianluca Chiapello y soy estudiante de Desarrollo Full Stack
            en Educación IT. Este proyecto fue desarrollado como trabajo integrador
            con el objetivo de aplicar conocimientos de diseño web, desarrollo
            frontend, experiencia de usuario y gestión de datos en un entorno de
            comercio electrónico.
        </p>
        <h1>Frase representativa</h1>
        <p>Conquista tu máximo potencial.</p>
    </div>
    <div className="about-card-container">
        <h2 className="title-about">El equipo detrás de tu Experiencia</h2>
        <div className="about-card">
            <div className="card-header">
                <img src="../src/assets/images/gian.png" alt="Gianluca Chiapello" />
            </div>
            <div className="card-body">
                <h2 className="about-name">Gianluca Chiapello</h2>
                <h3 className="about-type">Raza: Humano</h3>
            </div>
            <div className="card-footer">
                <a href="https://www.instagram.com/gianchiape/" target="_blank">
                    <FontAwesomeIcon icon={faInstagram} className="fa-brands fa-instagram" />
                </a>
            </div>
        </div>
        <div className="about-card">
            <div className="card-header">
                <img src="../src/assets/images/nina.png" alt="Gata Nina" />
            </div>
            <div className="card-body">
                <h2 className="about-name">Nina</h2>
                <h3 className="about-type">Raza: Gato</h3>
            </div>
            <div className="card-footer">
                <a
                    href="https://img.desmotivaciones.es/201202/cathahahaha.jpg"
                    target="_blank"
                    alt="Meme gato"
                >
                    <FontAwesomeIcon icon={faWarning} className="fa-solid fa-triangle-exclamation" />
                </a>
            </div>
        </div>
    </div>
</main>
)}
