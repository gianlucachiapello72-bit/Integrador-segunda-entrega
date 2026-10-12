import axios from "axios";

const api = axios.create({
    baseURL: "https://6aab2392ea0e22daa6dbcf33.mockapi.io",
});

export const getUsers = async () => {
    const { data } = await api.get("/users");
    return data;
};

export const createUser = async (user) => {
    const { data } = await api.post("/users", user);
    return data;
};

export const updateUser = async (id, user) => {
    const { data } = await api.put(`/users/${id}`, user);
    return data;
};

export const deleteUser = async (id) => {
    const { data } = await api.delete(`/users/${id}`);
    return data;
};