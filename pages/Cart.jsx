import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { useOrder } from "../components/context/OrderProvider";
import "./pages-styles/Cart.css";

export default function Cart() {
    const { order, count, total, removeItemFromCart, clearCart, createOrder } = useOrder();

    const handleClear = async () => {
        const result = await Swal.fire({
            icon: "warning",
            title: "¿Vaciar el carrito?",
            text: "Se quitarán todos los productos.",
            showCancelButton: true,
            confirmButtonText: "Sí, vaciar",
            cancelButtonText: "Cancelar",
        });

        if (result.isConfirmed) clearCart();
    };

    if (order.length === 0) {
        return (
            <section className="cart-section cart-section-empty">
                <h1>Tu carrito</h1>
                <p className="cart-empty">Tu carrito está vacío. Por favor, agrega algunos productos.</p>
                <Link to="/products" className="cart-btn cart-btn-primary">
                    Ver productos
                </Link>
            </section>
        );
    }

    return (
        <section className="cart-section">
            <h1>Tu carrito</h1>

            <ul className="cart-list">
                {order.map((item) => (
                    <li key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} className="cart-item-image" />

                        <div className="cart-item-info">
                            <h2>{item.name}</h2>
                            <p>Precio: ${Number(item.price).toLocaleString("es-AR")}</p>
                            <p>Cantidad: {item.quantity}</p>
                            <p className="cart-item-subtotal">
                                Subtotal: ${(Number(item.price) * item.quantity).toLocaleString("es-AR")}
                            </p>
                        </div>

                        <button
                            type="button"
                            className="cart-item-remove"
                            onClick={() => removeItemFromCart(item.id)}
                            aria-label={`Quitar ${item.name}`}
                        >
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                    </li>
                ))}
            </ul>

            <div className="cart-summary">
                <p>Productos: {count}</p>
                <p className="cart-total">Total: ${total.toLocaleString("es-AR")}</p>

                <button type="button" className="cart-btn cart-btn-primary" onClick={createOrder}>
                    Finalizar compra
                </button>
                <button type="button" className="cart-btn cart-btn-secondary" onClick={handleClear}>
                    Vaciar carrito
                </button>
            </div>
        </section>
    );
}