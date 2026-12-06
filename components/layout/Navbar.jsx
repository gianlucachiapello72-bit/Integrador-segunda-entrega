import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { faHome, faUser } from "@fortawesome/free-regular-svg-icons";
import { useOrder } from "../context/OrderProvider";
import { useUser } from "../context/UseUser";

export default function NavBar() {
    const { count } = useOrder();
    const { user, logout } = useUser();
    const [menuAbierto, setMenuAbierto] = useState(false);

    const toggleMenu = () => setMenuAbierto(!menuAbierto);
    const cerrarMenu = () => setMenuAbierto(false);

    return (
        <header className="site-header">
            <div className="header-container">
                <div className="logo-container">
                    <Link to="/" onClick={cerrarMenu}>
                        <img
                            src="/src/assets/images/logo.png"
                            alt="Logo Magno Fit"
                            className="logo-web"
                        />
                    </Link>
                </div>

                <button
                    className="hamburguesa"
                    onClick={toggleMenu}
                    aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuAbierto}
                >
                    <FontAwesomeIcon icon={menuAbierto ? faXmark : faBars} />
                </button>

                <div className={`nav-container ${menuAbierto ? "abierto" : ""}`}>
                    <nav className="main-nav">
                        <ul>
                            <li><Link to="/" onClick={cerrarMenu}>Inicio</Link></li>
                            <li><Link to="/products" onClick={cerrarMenu}>Productos</Link></li>
                            <li><Link to="/register" onClick={cerrarMenu}>Registro</Link></li>
                            <li><Link to="/contact" onClick={cerrarMenu}>Contacto</Link></li>
                            <li><Link to="/about" onClick={cerrarMenu}>Acerca de</Link></li>
                            <li><Link to="/admin-products" onClick={cerrarMenu}>Admin Productos</Link></li>
                            <li><Link to="/admin-users" onClick={cerrarMenu}>Admin Usuarios</Link></li>
                        </ul>
                    </nav>
                </div>

                <div className="user-actions">
                    <Link to="/"><FontAwesomeIcon icon={faHome} /></Link>
                    <Link to="/cart" className="cart-link">
                        <FontAwesomeIcon icon={faCartShopping} />
                        {count > 0 && <span className="cart-badge">{count}</span>}
                    </Link>
                    {user ? (
                        <>
                            <span className="user-name">Hola, {user.name?.split(" ")[0]}</span>
                            <button type="button" className="logout-btn" onClick={logout}>
                                Salir
                            </button>
                        </>
                    ) : (
                        <Link to="/login" aria-label="Iniciar sesión">
                            <FontAwesomeIcon icon={faUser} />
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
