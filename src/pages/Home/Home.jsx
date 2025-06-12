// src/pages/Home/Home.jsx
import DefaultLayout from "../../components/templates/DefaultLayout";
import CardsSection from "../../components/organisms/CardsSection/CardsSection";
import SectionEditorModal from "../../components/organisms/EditorModal/SectionEditorModal";

import { useEffect, useState } from "react";
import { fetchProducts } from "../ProductsPage/productService";
import { loadSections, saveSections } from "../../utils/sectionStorage";

import "./style.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [sections, setSections] = useState([]);

  const [selectedSection, setSelectedSection] = useState(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    fetchProducts().then(setProducts);
    const savedSections = loadSections();
    setSections(savedSections);
  }, []);

  const handleEditSection = (sectionId) => {
    const sec = sections.find((s) => s.id === sectionId);
    setSelectedSection(sec);
    setIsEditorOpen(true);
  };

  const handleSaveSection = (updatedSection) => {
    const updatedSections = sections.map((s) =>
      s.id === updatedSection.id ? updatedSection : s
    );
    setSections(updatedSections);
    saveSections(updatedSections);
  };

  return (
    <DefaultLayout>
      {sections.map((section) => (
        <CardsSection
          key={section.id}
          sectionId={section.id}
          title={
            <>
              {section.title}
              <button
                onClick={() => handleEditSection(section.id)}
                className="btn btn-sm btn-outline-primary ms-2"
              >
                ✏️
              </button>
            </>
          }
          subtitle={section.subtitle}
          highlighted={section.highlighted}
          items={products.filter((p) => section.productIds.includes(p.idProduct))}
        />
      ))}

      <SectionEditorModal
        visible={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        section={selectedSection}
        allProducts={products}
        onSave={handleSaveSection}
      />
    </DefaultLayout>
  );
};

export default Home;
