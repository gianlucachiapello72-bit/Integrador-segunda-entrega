import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "./pages-styles/Login.css";
import { useUser } from "../components/context/UseUser";



const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {

    const { login } = useUser();

    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = async (data) => {
        await login(data);
        reset();
    };

    return (
        <section className="login-section">
            <h1>Iniciar sesión</h1>

            <form className="login-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                <label htmlFor="login-email">Email</label>
                <input
                    type="email"
                    id="login-email"
                    placeholder="ej.: tuemail@email.com"
                    {...register("email", {
                        required: "El correo es obligatorio",
                        pattern: {
                            value: EMAIL_REGEX,
                            message: "El formato del correo no es válido",
                        },
                    })}
                />
                {errors.email && <span className="error-message">{errors.email.message}</span>}

                <label htmlFor="login-password">Contraseña</label>
                <div className="password-field">
                    <input
                        type={showPassword ? "text" : "password"}
                        id="login-password"
                        placeholder="ej.: tucontraseña"
                        {...register("password", {
                            required: "La contraseña es obligatoria",
                            minLength: {
                                value: 6,
                                message: "La contraseña debe tener al menos 6 caracteres",
                            },
                        })}
                    />
                    <button
                        type="button"
                        className="toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    >
                        <FontAwesomeIcon icon={showPassword ? faEye : faEyeSlash} />
                    </button>
                </div>
                {errors.password && <span className="error-message">{errors.password.message}</span>}

                <Link to="/" className="forgot-link">¿Olvidaste tu contraseña?</Link>

                <button type="submit" className="login-button" disabled={isSubmitting}>
                    Iniciar sesión
                </button>
            </form>

            <p className="login-footer">
                ¿No tenés cuenta aún? <Link to="/register">Crear cuenta</Link>
            </p>
        </section>


    );
}