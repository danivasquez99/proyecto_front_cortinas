import React, { useEffect, useState } from "react";
import { fetchProducts } from "../../Products/productService";
import { loadSections, saveSections } from "../../utils/sectionStorage";
import { v4 as uuidv4 } from "uuid";
import Button from "../../components/atoms/Button/Button";

const SectionManager = () => {
  const [products, setProducts] = useState([]);
  const [sections, setSections] = useState([]);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [selectedProductIds, setSelectedProductIds] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
    setSections(loadSections());
  }, []);

  const toggleProduct = (id) => {
    setSelectedProductIds((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  const createSection = () => {
    if (!title.trim()) return;

    const newSection = {
      id: uuidv4(),
      title,
      subtitle,
      productIds: selectedProductIds,
      highlighted: false,
    };

    const updated = [...sections, newSection];
    setSections(updated);
    saveSections(updated);
    setTitle("");
    setSubtitle("");
    setSelectedProductIds([]);
  };

  return (
    <div className="p-4">
      <h2>Administrar secciones de productos</h2>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="form-control my-2"
      />
      <input
        type="text"
        placeholder="Subtítulo"
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
        className="form-control mb-2"
      />

      <div className="mb-3">
        <strong>Seleccioná productos:</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          {products.map((p) => (
            <label key={p.idProduct} style={{ minWidth: "150px" }}>
              <input
                type="checkbox"
                checked={selectedProductIds.includes(p.idProduct)}
                onChange={() => toggleProduct(p.idProduct)}
              />{" "}
              {p.name}
            </label>
          ))}
        </div>
      </div>

      <Button onClick={createSection} text="Crear sección" />

      <hr />
      <h4>Secciones actuales:</h4>
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            {s.title} ({s.productIds.length} productos)
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SectionManager;
