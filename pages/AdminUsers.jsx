import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { getUsers, createUser, updateUser, deleteUser } from "../services/users.service";
import Loader from "../components/ui/Loader";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const formRef = useRef(null);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm();

    const loadUsers = () => {
        setLoading(true);
        getUsers()
            .then(setUsers)
            .catch((error) => {
                Swal.fire({
                    icon: "error",
                    title: "Error al cargar los usuarios",
                    text: error.message,
                });
            })
            .finally(() => setLoading(false));
    };

    const handleDelete = async (user) => {
        const result = await Swal.fire({
            icon: "warning",
            title: "¿Eliminar usuario?",
            text: `Vas a eliminar a "${user.name}". Esta acción no se puede deshacer.`,
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
        });

        if (!result.isConfirmed) return;

        try {
            await deleteUser(user.id);
            Swal.fire({
                icon: "success",
                title: "Usuario eliminado",
                timer: 1500,
                showConfirmButton: false,
            });
            loadUsers();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "No se pudo eliminar",
                text: error.message,
            });
        }
    };

    const handleEdit = (user) => {
        setSelectedUser(user);

        setValue("name", user.name);
        setValue("email", user.email);
        setValue("password", user.password);
        setValue("birthDate", user.birthDate ? user.birthDate.slice(0, 10) : "");
        setValue("province", user.province);

        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleCancelEdit = () => {
        setSelectedUser(null);
        reset({
            name: "",
            email: "",
            password: "",
            birthDate: "",
            province: "",
        });
    };

    const onSubmit = async (data) => {
        const user = {
            name: data.name,
            email: data.email,
            password: data.password,
            birthDate: data.birthDate,
            province: data.province,
        };

        try {
            if (selectedUser) {
                const updated = await updateUser(selectedUser.id, user);
                setUsers((prev) => prev.map((u) => (u.id === selectedUser.id ? updated : u)));
                Swal.fire({ icon: "success", title: "Usuario actualizado", timer: 1500, showConfirmButton: false });
            } else {
                const created = await createUser(user);
                setUsers((prev) => [...prev, created]);
                Swal.fire({ icon: "success", title: "Usuario creado", timer: 1500, showConfirmButton: false });
            }
            handleCancelEdit();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: selectedUser ? "No se pudo actualizar el usuario" : "No se pudo crear el usuario",
                text: error.message,
            });
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    return (
        <>
            <section className="admin-section">
                <h1>Administrador de Usuarios</h1>

                {loading ? (
                    <Loader />
                ) : (
                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Fecha de nacimiento</th>
                                    <th>Provincia</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            {new Date(user.birthDate).toLocaleDateString("es-AR")}
                                        </td>
                                        <td>{user.province}</td>
                                        <td>
                                            <button className="btn-edit" onClick={() => handleEdit(user)}>
                                                Editar
                                            </button>
                                            <button
                                                className="btn-delete"
                                                onClick={() => handleDelete(user)}
                                            >
                                                Borrar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
            <section className="form-section" ref={formRef}>
                <div className="admin-form">
                    <h1>{selectedUser ? "Editar Usuario" : "Agregar Usuario"}</h1>

                    <form className="add-products-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                        <label htmlFor="user-name">Nombre completo</label>
                        <input
                            type="text"
                            id="user-name"
                            placeholder="Nombre completo"
                            {...register("name", {
                                required: "El nombre es obligatorio",
                                minLength: { value: 3, message: "El nombre debe tener al menos 3 caracteres" },
                            })}
                        />
                        {errors.name && <span className="error-message">{errors.name.message}</span>}

                        <label htmlFor="user-email">Correo electrónico</label>
                        <input
                            type="email"
                            id="user-email"
                            placeholder="tu@correo.com"
                            {...register("email", {
                                required: "El correo es obligatorio",
                                pattern: { value: EMAIL_REGEX, message: "El formato del correo no es válido" },
                            })}
                        />
                        {errors.email && <span className="error-message">{errors.email.message}</span>}

                        <label htmlFor="user-password">Contraseña</label>
                        <input
                            type="password"
                            id="user-password"
                            placeholder="Mínimo 6 caracteres"
                            {...register("password", {
                                required: "La contraseña es obligatoria",
                                minLength: { value: 6, message: "La contraseña debe tener al menos 6 caracteres" },
                            })}
                        />
                        {errors.password && <span className="error-message">{errors.password.message}</span>}

                        <label htmlFor="user-birthdate">Fecha de nacimiento</label>
                        <input
                            type="date"
                            id="user-birthdate"
                            {...register("birthDate", { required: "La fecha de nacimiento es obligatoria" })}
                        />
                        {errors.birthDate && <span className="error-message">{errors.birthDate.message}</span>}

                        <label htmlFor="user-province">Provincia o país</label>
                        <select id="user-province" {...register("province", { required: "Selecciona una opción" })}>
                            <option value="">Seleccioná una opción</option>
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

                        <button type="submit" disabled={isSubmitting}>
                            {isSubmitting
                                ? "Guardando..."
                                : selectedUser
                                    ? "Guardar cambios"
                                    : "Agregar usuario"}
                        </button>

                        {selectedUser && (
                            <button type="button" onClick={handleCancelEdit}>
                                Cancelar edición
                            </button>
                        )}
                    </form>
                </div>
            </section>
        </>
    );
}