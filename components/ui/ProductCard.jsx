import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBasketShopping, faEye } from "@fortawesome/free-solid-svg-icons";
import "../../pages/pages-styles/Home.css";
import { useOrder } from "../context/OrderProvider";

export default function ProductCard({ product }) {
    const { addItemToCart } = useOrder();
    const { id, name, category, price, image, stock } = product;
    
    const sinStock = stock === 0;
    return (
        <div className="product-card">
            <div className="card-header">
                <img src={image} alt={name} />
                {sinStock && <span className="badge badge-out">Sin stock</span>}
            </div>

            <div className="card-body">
                <h2 className="product-name">{name}</h2>
                <h3 className="category">{category}</h3>
            </div>

            <div className="card-footer">
                <p className="price">${Number(price).toLocaleString("es-AR")}</p>

                <button
                    type="button"
                    className="main-button"
                    onClick={() => addItemToCart(product)}
                    disabled={sinStock}
                >
                    <FontAwesomeIcon icon={faBasketShopping} />
                    Comprar
                </button>

                <Link to={`/products/${id}`} className="main-button">
                    <FontAwesomeIcon icon={faEye} />
                    Ver Producto
                </Link>
            </div>
        </div>
    );
}
