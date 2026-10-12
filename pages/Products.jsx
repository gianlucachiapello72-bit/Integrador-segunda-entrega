import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getProducts } from "../services/products.service";
import ProductCard from "../components/ui/ProductCard";
import Loader from "../components/ui/Loader";
import "./pages-styles/Products.css";
import Sidebar from "../components/layout/Sidebar";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedPrices, setSelectedPrices] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedCharacteristics, setSelectedCharacteristics] = useState([]);

    const handleCategoryChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((c) => c !== category)
                : [...prev, category]
        );
    };

    const handlePriceChange = (price) => {
        setSelectedPrices((prev) =>
            prev.includes(price)
                ? prev.filter((p) => p !== price)
                : [...prev, price]
        );
    };

    const handleBrandChange = (brand) => {
        setSelectedBrands((prev) =>
            prev.includes(brand)
                ? prev.filter((b) => b !== brand)
                : [...prev, brand]
        );
    };

    const handleCharacteristicChange = (characteristic) => {
        setSelectedCharacteristics((prev) =>
            prev.includes(characteristic)
                ? prev.filter((c) => c !== characteristic)
                : [...prev, characteristic]
        );
    };

    const clearFilters = () => {
        setSelectedCategories([]);
        setSelectedPrices([]);
        setSelectedBrands([]);
        setSelectedCharacteristics([]);
    };

    const filteredProducts = products.filter((product) => {
        const price = Number(product.price);

        const matchCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);

        const matchPrice =
            selectedPrices.length === 0 ||
            (selectedPrices.includes("under15") && price < 15000) ||
            (selectedPrices.includes("15to30") && price >= 15000 && price <= 30000) ||
            (selectedPrices.includes("over30") && price > 30000);

        const brand = product.name.includes("ONE FIT") ? "ONE FIT" : "ENA";
        const matchBrand =
            selectedBrands.length === 0 || selectedBrands.includes(brand);

        const matchCharacteristics =
            selectedCharacteristics.length === 0 ||
            selectedCharacteristics.every((c) =>
                (product.characteristics ?? []).includes(c)
            );

        return matchCategory && matchPrice && matchBrand && matchCharacteristics;
    });

    useEffect(() => {
        getProducts()
            .then(setProducts)
            .catch((error) => {
                Swal.fire({
                    icon: "error",
                    title: "Error al cargar los productos, intenta nuevamente.",
                    text: error.message,
                });
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const hayFiltros =
            selectedCategories.length > 0 ||
            selectedPrices.length > 0 ||
            selectedBrands.length > 0 ||
            selectedCharacteristics.length > 0;

        if (!loading && hayFiltros && filteredProducts.length === 0) {
            Swal.fire({
                icon: "info",
                title: "Sin resultados",
                text: "No hay productos que coincidan con los filtros seleccionados.",
                showCancelButton: true,
                confirmButtonText: "Limpiar filtros",
                cancelButtonText: "Cerrar",
            }).then((result) => {
                if (result.isConfirmed) clearFilters();
            });
        }
    }, [filteredProducts.length]);

    return (
        <section className="products-section">
            <h1>Nuestros Productos</h1>
            <p>
                Descubre nuestra amplia gama de suplementos deportivos y productos de
                calidad para que alcances tus objetivos.
            </p>

            <div className="products-layout">
                <Sidebar
                    selectedCategories={selectedCategories}
                    onCategoryChange={handleCategoryChange}
                    selectedPrices={selectedPrices}
                    onPriceChange={handlePriceChange}
                    selectedBrands={selectedBrands}
                    onBrandChange={handleBrandChange}
                    selectedCharacteristics={selectedCharacteristics}
                    onCharacteristicChange={handleCharacteristicChange}
                />
                {loading ? (
                    <Loader />
                ) : filteredProducts.length === 0 ? (
                    <p className="no-results-message">
                    </p>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}