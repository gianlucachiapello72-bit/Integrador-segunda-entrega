import "../pages/pages-styles/Contact.css";

export default function Contact() {
    return (
        <main className="contact-main">
            <section className="contact-section">
                <h1>Contacto</h1>
                <p>¿Tienes alguna pregunta o comentario? ¡Nos encantaría escucharte!</p>
                <form className="contact-form">
                    <label htmlFor="nombre">Nombre completo:</label>
                    <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        placeholder="Tu nombre completo"
                        required=""
                    />
                    <label htmlFor="email">Correo electrónico:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="tucorreo@ejemplo.com"
                        required=""
                    />
                    <label htmlFor="mensaje">Mensaje:</label>
                    <textarea
                        id="mensaje"
                        name="mensaje"
                        placeholder="Escribí tu mensaje aquí..."
                        required=""
                        minLength={20}
                        maxLength={1000}
                        defaultValue={""}
                    />
                    <button type="submit">Enviar mensaje</button>
                </form>
            </section>
            <section className="map-section">
                <h2>Encuéntranos</h2>
                <p>
                    Tenemos una tienda física donde puedes visitarnos para comprar o retirar
                    nuestros productos.
                </p>
                <div className="map-wrapper">
                    <div className="map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3073.76441197685!2d-60.70766742467265!3d-31.644246607303035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b5a9bb4189c28b%3A0x140081e2c6369b26!2s25%20de%20Mayo%202732%2C%20S3000FTY%20Santa%20Fe%20de%20la%20Vera%20Cruz%2C%20Santa%20Fe!5e1!3m2!1ses-419!2sar!4v1780768021860!5m2!1ses-419!2sar"
                            width={600}
                            height={450}
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>
        </main>

    )
}
