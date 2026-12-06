import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { getProductById } from "../services/products.service";
import { useOrder } from "../components/context/OrderProvider";
import Loader from "../components/ui/Loader";
import "./pages-styles/ProductDetail.css";

export default function ProductDetail() {
    const { id } = useParams();
    const { addItemToCart } = useOrder();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        getProductById(id)
            .then(setProduct)
            .catch((error) => {
                Swal.fire({
                    icon: "error",
                    title: "No pudimos cargar el producto",
                    text: error.message,
                });
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <Loader />;
    if (!product) return <p>Producto no encontrado.</p>;

    const { name, category, price, description, image, stock = [] } = product;
    const sinStock = stock === 0;

    const handleAdd = () => {
        addItemToCart(product, quantity);
        setQuantity(1);
    };

    return (
        <div className="product-detail-container">
            <div className="product-image">
                <img src={image} alt={name} />
            </div>

            <div className="product-detail-info">
                <h1>{name}</h1>

                <div className="product-category-price">
                    <p>{category}</p>
                    <p>${Number(price).toLocaleString("es-AR")}</p>
                </div>
                <div className="product-shop">
                    <input
                        type="number"
                        value={quantity}
                        min={1}
                        max={stock}
                        onChange={(e) =>
                            setQuantity(Math.max(1, Math.min(Number(e.target.value) || 1, stock)))
                        }
                        disabled={sinStock}
                    />
                    <button
                        className="add-to-cart-btn"
                        onClick={handleAdd}
                        disabled={sinStock}
                    >
                        {sinStock ? "Sin stock" : "Agregar al Carrito"}
                    </button>
                </div>

                <p className="stock-disponible">Stock disponible: {stock}</p>

                <div className="product-description">
                    <h2>Descripción del Producto</h2>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
}


