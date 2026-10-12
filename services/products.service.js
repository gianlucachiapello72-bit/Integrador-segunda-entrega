import axios from "axios";

const api = axios.create({
    baseURL: `https://6aab2392ea0e22daa6dbcf33.mockapi.io/`
});

export const getProductById = async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
};

export const getProducts = async () => {
    const { data } = await api.get("/products");
    return data;
};

export const createProduct = async (product) => {
    const { data } = await api.post("/products", product);
    return data;
};

export const updateProduct = async (id, product) => {
    const { data } = await api.put(`/products/${id}`, product);
    return data;
};

export const deleteProduct = async (id) => {
    const { data } = await api.delete(`/products/${id}`);
    return data;
};