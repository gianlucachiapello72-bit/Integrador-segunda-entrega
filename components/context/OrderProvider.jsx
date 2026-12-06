import { createContext, useContext, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    const [order, setOrder] = useState([]);
    const [count, setCount] = useState(0); 
    const [total, setTotal] = useState(0); 

    const addItemToCart = (product, qty = 1) => {
        const existing = order.find((item) => item.id === product.id);
        const currentQty = existing ? existing.quantity : 0;

        const available = Number(product.stock) - currentQty;
        const toAdd = Math.min(qty, available);

        if (toAdd <= 0) {
            Swal.fire({
                icon: "info",
                title: "Stock máximo alcanzado",
                text: "Ya tienes en el carrito todas las unidades disponibles.",
                timer: 2000,
                showConfirmButton: false,
            });
            return;
        }

        if (existing) {
            setOrder(
                order.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + toAdd }
                        : item
                )
            );
        } else {
            setOrder([...order, { ...product, quantity: toAdd }]);
        }

        setCount(count + toAdd);
        setTotal(total + Number(product.price) * toAdd);
    };

    const removeItemFromCart = (id) => {
        const item = order.find((i) => i.id === id);
        if (!item) return;

        setOrder(order.filter((i) => i.id !== id));
        setCount(count - item.quantity);
        setTotal(total - Number(item.price) * item.quantity);
    };

    const clearCart = () => {
        setOrder([]);
        setCount(0);
        setTotal(0);
    };

    const createOrder = async () => {
        const token = localStorage.getItem("token");

        const newOrder = {
            items: order.map((item) => ({
                productId: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
            })),
            total,
        };

        try {
            await axios.post("/api/orders", newOrder, {
                headers: { Authorization: `Bearer ${token}` },
            });
            Swal.fire({
                icon: "success",
                title: "¡Compra realizada!",
                timer: 1500,
                showConfirmButton: false,
            });
            clearCart();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "No se pudo finalizar la compra",
                text: error.message,
            });
        }
    };
    
    return (
        <OrderContext.Provider
            value={{
                order,
                count,
                total,
                addItemToCart,
                removeItemFromCart,
                clearCart,
                createOrder,
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export const useOrder = () => useContext(OrderContext);