import { Navigate } from "react-router-dom";
import { useUser } from "../components/context/UseUser.jsx";

export default function AdminRoute({ children }) {
    const { isAdmin } = useUser();
    return isAdmin ? children : <Navigate to="/login" replace />;
}