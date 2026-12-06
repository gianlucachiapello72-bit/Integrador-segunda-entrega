import { createContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import Swal from "sweetalert2"
const UserContext = createContext()

const UserProvider = ({ children }) => {

    const navigate = useNavigate()
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    )
    async function login(data) {
        try {
            const response = await axios.post("http://localhost:3000/users/login", data)
            console.log(response.data)
            localStorage.setItem("token", response.data.token)
            localStorage.setItem("user", JSON.stringify(response.data.user))
            setUser(response.data.user)

            setTimeout(() => {
                navigate("/products")
            }, 1000)
        } catch (error) {
            console.log(error)
            Swal.fire({
                title: "Error",
                text: "Datos incorrectos, por favor verifica tu correo y contraseña",
                icon: "error"
            })
        }
    }

    async function logout() {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        setUser(null)
        Swal.fire({
            title: "Tu sesión ha finalizado",
            text: "Se ha cerrado tu sesión por seguridad, vuelve a iniciar sesión para continuar",
            timer: 3000,
        })}

    useEffect(() => {
        window.addEventListener("auth:logout", logout)
        return () => {
            window.removeEventListener("auth:logout", logout)
        }
    }, [])


    return <UserContext.Provider value={{
        user,
        login,
        logout,
        isAdmin: user?.role === "admin"
    }}>
        {children}
    </UserContext.Provider>
}
export { UserProvider, UserContext }