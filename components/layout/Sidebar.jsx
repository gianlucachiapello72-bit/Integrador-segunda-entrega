import "./Sidebar.css";

export default function Sidebar({
    selectedCategories,
    onCategoryChange,
    selectedPrices,
    onPriceChange,
    selectedBrands,
    onBrandChange,
    selectedCharacteristics,
    onCharacteristicChange,
}) {
    return (
        <aside className="sidebar">
            <h2>Filtros</h2>

            <div className="filter-group">
                <h4 className="filter-category">Categoría</h4>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCategories.includes("Proteína")}
                        onChange={() => onCategoryChange("Proteína")}
                    />
                    Proteína
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCategories.includes("Creatina")}
                        onChange={() => onCategoryChange("Creatina")}
                    />
                    Creatina
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCategories.includes("Pre-Workout")}
                        onChange={() => onCategoryChange("Pre-Workout")}
                    />
                    Pre-Workout
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCategories.includes("Gainer")}
                        onChange={() => onCategoryChange("Gainer")}
                    />
                    Gainer
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCategories.includes("Vitaminas y Minerales")}
                        onChange={() => onCategoryChange("Vitaminas y Minerales")}
                    />
                    Vitaminas y Minerales
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCategories.includes("Salud y Bienestar")}
                        onChange={() => onCategoryChange("Salud y Bienestar")}
                    />
                    Salud y Bienestar
                </label>
            </div>

            <div className="filter-group">
                <h4 className="filter-category">Precio</h4>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedPrices.includes("under15")}
                        onChange={() => onPriceChange("under15")}
                    />
                    Menos de $15.000
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedPrices.includes("15to30")}
                        onChange={() => onPriceChange("15to30")}
                    />
                    $15.000 - $30.000
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedPrices.includes("over30")}
                        onChange={() => onPriceChange("over30")}
                    />
                    Más de $30.000
                </label>
            </div>

            <div className="filter-group">
                <h4 className="filter-category">Marca</h4>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedBrands.includes("ENA")}
                        onChange={() => onBrandChange("ENA")}
                    />
                    ENA
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedBrands.includes("ONE FIT")}
                        onChange={() => onBrandChange("ONE FIT")}
                    />
                    ONE FIT
                </label>
            </div>

            <div className="filter-group">
                <h4 className="filter-category">Características</h4>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCharacteristics.includes("Certificado")}
                        onChange={() => onCharacteristicChange("Certificado")}
                    />
                    Certificado
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCharacteristics.includes("Vegano")}
                        onChange={() => onCharacteristicChange("Vegano")}
                    />
                    Vegano
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCharacteristics.includes("Sin lactosa")}
                        onChange={() => onCharacteristicChange("Sin lactosa")}
                    />
                    Sin lactosa
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={selectedCharacteristics.includes("Sin gluten")}
                        onChange={() => onCharacteristicChange("Sin gluten")}
                    />
                    Sin Gluten
                </label>
            </div>
        </aside>
    );
}
