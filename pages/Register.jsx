import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { createUser } from "../services/users.service";
import "../pages/pages-styles/Register.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
    const {
        register,
        handleSubmit,
        getValues,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = async (data) => {
        const user = {
            name: data.name,
            email: data.email,
            password: data.password,
            birthDate: data.birthDate,
            province: data.province,
        };

        try {
            await createUser(user);
            Swal.fire({
                icon: "success",
                title: "¡Registro exitoso!",
                text: "Tu cuenta fue creada correctamente.",
            });
            reset();
        } catch {
            Swal.fire({
                icon: "error",
                title: "No pudimos registrarte",
                text: "Ocurrió un error al crear la cuenta. Intenta nuevamente.",
            });
        }
    };

    return (
        <section className="register-section">
            <h1>Registrate y accede a beneficios exclusivos</h1>
            <p>
                Completa el formulario para crear tu cuenta y obtener acceso a ofertas
                especiales y beneficios para miembros. También te vamos a dar una atención
                personalizada dependiendo de tus objetivos.
            </p>

            <form className="register-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                <label htmlFor="nombre">Nombre completo</label>
                <input
                    type="text"
                    id="nombre"
                    placeholder="Tu nombre completo"
                    {...register("name", {
                        required: "El nombre es obligatorio", minLength: {
                            value: 3,
                            message: "El nombre debe tener al menos 3 caracteres",
                        }
                    })}
                />
                {errors.name && <span className="error-message">{errors.name.message}</span>}

                <label htmlFor="email">Correo electrónico</label>
                <input
                    type="email"
                    id="email"
                    placeholder="tu@correo.com"
                    {...register("email", {
                        required: "El correo es obligatorio",
                        pattern: {
                            value: EMAIL_REGEX,
                            message: "El formato del correo no es válido",
                        },
                    })}
                />
                {errors.email && <span className="error-message">{errors.email.message}</span>}

                <label htmlFor="password">Contraseña</label>
                <input
                    type="password"
                    id="password"
                    placeholder="Mínimo 6 caracteres"
                    {...register("password", {
                        required: "La contraseña es obligatoria",
                        minLength: {
                            value: 6,
                            message: "La contraseña debe tener al menos 6 caracteres",
                        },
                    })}
                />
                {errors.password && <span className="error-message">{errors.password.message}</span>}

                <label htmlFor="repetirPassword">Repetir contraseña</label>
                <input
                    type="password"
                    id="repetirPassword"
                    placeholder="Repetí tu contraseña"
                    {...register("repetirPassword", {
                        required: "Debes repetir la contraseña",
                        validate: (value) =>
                            value === getValues("password") || "Las contraseñas no coinciden",
                    })}
                />
                {errors.repetirPassword && (
                    <span className="error-message">{errors.repetirPassword.message}</span>
                )}

                <label htmlFor="fecha">Fecha de nacimiento</label>
                <input
                    type="date"
                    id="fecha"
                    {...register("birthDate", { required: "La fecha de nacimiento es obligatoria" })}
                />
                {errors.birthDate && <span className="error-message">{errors.birthDate.message}</span>}

                <label htmlFor="provincia">Provincia</label>
                <select id="provincia" {...register("province", { required: "Selecciona una opción" })}>
                    <option value="">Selecciona una opción</option>
                    <option value="buenos-aires">Buenos Aires</option>
                    <option value="cordoba">Córdoba</option>
                    <option value="santa-fe">Santa Fe</option>
                    <option value="mendoza">Mendoza</option>
                    <option value="tucuman">Tucumán</option>
                    <option value="entre-rios">Entre Ríos</option>
                    <option value="corrientes">Corrientes</option>
                    <option value="santiago-del-estero">Santiago del Estero</option>
                    <option value="formosa">Formosa</option>
                    <option value="chaco">Chaco</option>
                    <option value="misiones">Misiones</option>
                    <option value="salta">Salta</option>
                    <option value="jujuy">Jujuy</option>
                    <option value="la-pampa">La Pampa</option>
                    <option value="san-juan">San Juan</option>
                    <option value="san-luis">San Luis</option>
                    <option value="rio-negro">Río Negro</option>
                    <option value="chubut">Chubut</option>
                    <option value="catamarca">Catamarca</option>
                    <option value="la-rioja">La Rioja</option>
                    <option value="neuquen">Neuquén</option>
                    <option value="santa-cruz">Santa Cruz</option>
                    <option value="tierra-del-fuego">Tierra del Fuego</option>
                </select>
                {errors.province && <span className="error-message">{errors.province.message}</span>}

                <label htmlFor="observacion">Observación</label>
                <textarea
                    id="observacion"
                    placeholder="Alguna observación adicional..."
                    {...register("observacion")}
                />

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Registrando..." : "Registrarse"}
                </button>
            </form>
        </section>
    );
}
