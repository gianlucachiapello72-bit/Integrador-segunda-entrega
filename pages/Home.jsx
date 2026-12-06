import { useEffect, useState } from "react";
import { getProducts } from "../services/products.service";
import ProductCard from "../components/ui/ProductCard";
import { Link } from "react-router-dom";
import "../pages/pages-styles/Home.css";
import Swal from "sweetalert2";
import Loader from "../components/ui/Loader.jsx";
import "../components/ui/ui-styles/Loader.css"

export default function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProducts()
            .then((data) => {
                setProducts(data);
            })
            .catch((error) => {
                Swal.fire({
                    icon: "error",
                    title: "Error al cargar los productos, intenta nuevamente.",
                    text: error.message,
                })

            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            <section className="hero-banner">
                <Link to="/products">
                    <img
                        src="/src/assets/images/hero-banner.png"
                        alt="Banner Magno Fit"
                        className="banner-image"
                    />
                </Link>
                <div className="banner-content">
                    <h1>Comienza tu historia ahora</h1>
                </div>
            </section>
            <section className="hero-main-section">
                <div className="hero-main-content">
                    <h2>
                        Bienvenido a <span>Magno Fit</span>
                    </h2>
                    <p>
                        En Magno Fit creemos que los grandes resultados no se alcanzan por
                        casualidad. Cada objetivo logrado es el resultado de la constancia, el
                        esfuerzo y la determinación de superarse día a día. Seleccionamos
                        suplementos deportivos de alta calidad para acompañarte en cada etapa de
                        tu evolución. ¡Alcanzá tu máximo potencial con Magno Fit!
                    </p>
                </div>
                <div className="hero-main-image">
                    <img
                        src="/src/assets/images/hero-main-image.png"
                        alt="Suplementos Deportivos Magno Fit"
                    />
                </div>
            </section>
            <section className="products-section">
                <h2 className="products-main-title">Productos Destacados</h2>
                {loading ? (
                    <Loader />
                ) : (
                    <div className="product-container">
                        {products.slice(0, 10).map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>
            <section className="benefits-section">
                <div>
                    <i className="fa-solid fa-headset" />
                    <h3>Atención al Cliente las 24 horas</h3>
                    <p>
                        Nuestro equipo de atención al cliente está disponible las 24 horas del
                        día para ayudarte con cualquier duda o consulta.
                    </p>
                </div>
                <div>
                    <i className="fa-solid fa-truck" />
                    <h3>Entrega Rápida</h3>
                    <p>
                        Ofrecemos entrega rápida y segura a todo el país, para que recibas tus
                        productos sin demora.
                    </p>
                </div>
                <div>
                    <i className="fa-solid fa-shield-halved" />
                    <h3>Compra Segura</h3>
                    <p>
                        Garantizamos una experiencia de compra segura con métodos de pago
                        confiables y protección de datos.
                    </p>
                </div>
            </section>
        </>
    )
}
