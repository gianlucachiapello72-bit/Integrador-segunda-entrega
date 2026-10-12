import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getProducts, deleteProduct, createProduct, updateProduct } from "../services/products.service";
import { useForm } from "react-hook-form";
import Loader from "../components/ui/Loader";
import "../pages/pages-styles/AdminProducts.css";


export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: { characteristics: [] },
    });
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleEdit = (product) => {
        setSelectedProduct(product);

        setValue("name", product.name);
        setValue("price", product.price);
        setValue("description", product.description);
        setValue("category", product.category);
        setValue("image", product.image);
        setValue("stock", product.stock);
        setValue("characteristics", product.characteristics || []);

        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    };

    const handleCancelEdit = () => {
        setSelectedProduct(null);
        reset({
            name: "",
            price: "",
            description: "",
            category: "",
            image: "",
            stock: "",
            characteristics: [],
        });
    };

    const onSubmit = async (data) => {
        const product = {
            name: data.name,
            price: Number(data.price),
            description: data.description,
            category: data.category,
            image: data.image,
            stock: Number(data.stock),
            characteristics: data.characteristics || [],
        };

        try {
            if (selectedProduct) {
                const updated = await updateProduct(selectedProduct.id, product);
                setProducts((prev) => prev.map((p) => (p.id === selectedProduct.id ? updated : p)));
                Swal.fire({ icon: "success", title: "Producto actualizado", timer: 1500, showConfirmButton: false });
            } else {
                const created = await createProduct({ ...product, createdAt: new Date().toISOString() });
                setProducts((prev) => [...prev, created]);
                Swal.fire({ icon: "success", title: "Producto creado", timer: 1500, showConfirmButton: false });
            }
            handleCancelEdit();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: selectedProduct
                    ? "No se pudo actualizar el producto"
                    : "No se pudo crear el producto",
                text: error.message,
            });
        }
    };

    const loadProducts = () => {
        setLoading(true);
        getProducts()
            .then(setProducts)
            .catch((error) => {
                Swal.fire({
                    icon: "error",
                    title: "Error al cargar los productos",
                    text: error.message,
                });
            })
            .finally(() => setLoading(false));
    };

    const handleDelete = async (product) => {
        const result = await Swal.fire({
            icon: "warning",
            title: "¿Eliminar producto?",
            text: `Vas a eliminar "${product.name}". Esta acción no se puede deshacer.`,
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
        });

        if (!result.isConfirmed) return;

        try {
            await deleteProduct(product.id);
            Swal.fire({
                icon: "success",
                title: "Producto eliminado",
                timer: 1500,
                showConfirmButton: false,
            });
            loadProducts();
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "No se pudo eliminar",
                text: error.message,
            });
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    return (
        <>
            <section className="admin-section">
                <h1>Administrador de Productos</h1>

                {loading ? (
                    <Loader />
                ) : (
                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Foto</th>
                                    <th>Nombre</th>
                                    <th>Fecha de ingreso</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id}>
                                        <td>
                                            <img
                                                className="table-image"
                                                src={product.image}
                                                alt={product.name}
                                            />
                                        </td>
                                        <td>{product.name}</td>
                                        <td>
                                            {new Date(product.createdAt).toLocaleDateString("es-AR")}
                                        </td>
                                        <td>${Number(product.price).toLocaleString("es-AR")}</td>
                                        <td className={product.stock === 0 ? "stock-out" : product.stock <= 5 ? "stock-low" : ""}>
                                            {product.stock}
                                        </td>
                                        <td>
                                            <button className="btn-edit" onClick={() => handleEdit(product)}>
                                                Editar
                                            </button>
                                            <button className="btn-delete" onClick={() => handleDelete(product)}>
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
            <section className="form-section">
                <div className="admin-form">
                    <h1>{selectedProduct ? "Editar Producto" : "Agregar Producto"}</h1>
                    <form className="add-products-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                        <label htmlFor="nombre">Nombre</label>
                        <input
                            type="text"
                            id="nombre"
                            placeholder="Nombre del producto"
                            {...register("name", { required: "El nombre es obligatorio" })}
                        />
                        {errors.name && <span className="error-message">{errors.name.message}</span>}

                        <label htmlFor="precio">Precio</label>
                        <input
                            type="number"
                            id="precio"
                            placeholder="$0"
                            {...register("price", {
                                required: "El precio es obligatorio",
                                min: { value: 1, message: "El precio debe ser mayor a 0" },
                            })}
                        />
                        {errors.price && <span className="error-message">{errors.price.message}</span>}

                        <label htmlFor="descripcion">Descripción</label>
                        <textarea
                            id="descripcion"
                            placeholder="Descripción del producto"
                            {...register("description", { required: "La descripción es obligatoria" })}
                        />
                        {errors.description && <span className="error-message">{errors.description.message}</span>}

                        <label htmlFor="categoria">Categoría</label>
                        <select id="categoria" {...register("category", { required: "Selecciona una categoría" })}>
                            <option value="">Seleccioná una categoría</option>
                            <option value="Proteína">Proteína</option>
                            <option value="Creatina">Creatina</option>
                            <option value="Pre-Workout">Pre-Workout</option>
                            <option value="Gainer">Gainer</option>
                            <option value="Vitaminas y Minerales">Vitaminas y Minerales</option>
                            <option value="Salud y Bienestar">Salud y Bienestar</option>
                        </select>
                        {errors.category && <span className="error-message">{errors.category.message}</span>}

                        <label htmlFor="imagen">Imagen (URL)</label>
                        <input
                            type="text"
                            id="imagen"
                            placeholder="https://..."
                            {...register("image", { required: "La imagen es obligatoria" })}
                        />
                        {errors.image && <span className="error-message">{errors.image.message}</span>}

                        <label htmlFor="stock">Stock</label>
                        <input
                            type="number"
                            id="stock"
                            placeholder="0"
                            min={0}
                            {...register("stock", {
                                required: "El stock es obligatorio",
                                min: { value: 0, message: "El stock no puede ser negativo" },
                            })}
                        />
                        {errors.stock && <span className="error-message">{errors.stock.message}</span>}

                        <label>Características</label>
                        <label className="checkbox-label">
                            <input type="checkbox" value="Vegano" {...register("characteristics")} /> Vegano
                        </label>
                        <label className="checkbox-label">
                            <input type="checkbox" value="Sin gluten" {...register("characteristics")} /> Sin gluten
                        </label>
                        <label className="checkbox-label">
                            <input type="checkbox" value="Sin lactosa" {...register("characteristics")} /> Sin lactosa
                        </label>
                        <label className="checkbox-label">
                            <input type="checkbox" value="Certificado" {...register("characteristics")} /> Certificado
                        </label>

                        <button type="submit" disabled={isSubmitting}>
                            {isSubmitting
                                ? "Guardando..."
                                : selectedProduct
                                    ? "Guardar cambios"
                                    : "Agregar producto"}
                        </button>

                        {selectedProduct && (
                            <button type="button" onClick={handleCancelEdit}>
                                Cancelar edición
                            </button>
                        )}
                    </form>
                </div>
            </section>
        </>
    )
}
