import { useEffect, useState } from "react";
import DefaultLayout from "../../components/templates/DefaultLayout";
import CardsSection from "../../components/organisms/CardsSection/CardsSection";
import SectionEditorModal from "../../components/organisms/EditorModal/SectionEditorModal";
import { fetchProducts } from "../ProductsPage/productService";
import { loadSections, saveSections } from "../../utils/sectionStorage";
import { loadLuminaScript } from "../../utils/lumina";
import "./style.css";
import logo from "../../assets/logo.jpg";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newSection, setNewSection] = useState({
    title: "",
    subtitle: "",
    highlighted: false,
    productIds: [],
  });

  useEffect(() => {
    fetchProducts().then(setProducts);
    setSections(loadSections());
    loadLuminaScript();
  }, []);

  const handleEditSection = (sectionId) => {
    const sec = sections.find((s) => s.id === sectionId);
    setSelectedSection(sec);
    setIsEditorOpen(true);
  };

  const handleDeleteSection = (sectionId) => {
    const updated = sections.filter((s) => s.id !== sectionId);
    setSections(updated);
    saveSections(updated);
    window.Lumina?.warning("Sección eliminada.");
  };

  const handleSaveSection = (updatedSection) => {
    const updatedSections = sections.map((s) =>
      s.id === updatedSection.id ? updatedSection : s
    );
    setSections(updatedSections);
    saveSections(updatedSections);
  };

  const handleAddSection = () => {
    const nueva = {
      ...newSection,
      id: `sec-${Date.now()}`,
      productIds: newSection.productIds.map((id) => parseInt(id)),
    };
    const updatedSections = [...sections, nueva];
    setSections(updatedSections);
    saveSections(updatedSections);
    setNewSection({ title: "", subtitle: "", highlighted: false, productIds: [] });
    setIsAddModalOpen(false);
    window.Lumina?.success("¡Nueva sección agregada!");
  };

  return (
    <DefaultLayout>
      {/* HERO SECTION MEJORADO */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              {/* Logo Section */}
              <div className="logo-container">
                <img
                  src={logo}
                  alt="Cortinas Deco Pococí Logo"
                  className="hero-logo"
                />
              </div>

              {/* Main Title */}
              <div className="title-section">
                <h1 className="hero-title">
                  Cortinas Deco Pococí
                </h1>
                <div className="title-underline"></div>
                <p className="hero-subtitle">
                  ¡Un lujo a su alcance!
                </p>
              </div>

              {/* Description */}
              <div className="description-section">
                <p className="hero-description">
                  Plataforma todo‑en‑uno que hace más ágil el manejo de pedidos, clientes,
                  inventario y personal. Cotice, agende y realice seguimiento de forma eficiente.
                </p>
              </div>

              {/* Vision & Mission Cards */}
              <div className="cards-container">
                <div className="vision-mission-grid">
                  <div className="info-card vision-card">
                    <div className="card-icon">
                      <i className="bi bi-eye-fill"></i>
                    </div>
                    <h3 className="card-title">Visión</h3>
                    <p className="card-description">
                      Ser la primera opción en decoración con ideas frescas y procesos ágiles.
                    </p>
                  </div>

                  <div className="info-card mission-card">
                    <div className="card-icon">
                      <i className="bi bi-target"></i>
                    </div>
                    <h3 className="card-title">Misión</h3>
                    <p className="card-description">
                      Simplificar el trabajo y mejorar la experiencia del cliente.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="cta-section">
                <button
                  className="cta-button"
                  onClick={() => setIsAddModalOpen(true)}
                >
                  <i className="bi bi-plus-circle-fill"></i>
                  <span>Agregar Nueva Sección</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS CONTAINER */}
      <div className="sections-wrapper">
        <div className="container">
          {sections.length > 0 && (
            <div className="sections-header">
              <h2 className="sections-title">Nuestras Secciones</h2>
              <div className="sections-divider"></div>
            </div>
          )}

          {sections.map((section) => (
            <div key={section.id} className="section-item">
              <CardsSection
                sectionId={section.id}
                title={
                  <div className="section-header">
                    <span className="section-title">{section.title}</span>
                    <div className="section-actions">
                      <button
                        onClick={() => handleEditSection(section.id)}
                        className="action-btn edit-btn"
                        title="Editar sección"
                      >
                        <i className="bi bi-pencil-fill"></i>
                      </button>
                      <button
                        onClick={() => handleDeleteSection(section.id)}
                        className="action-btn delete-btn"
                        title="Eliminar sección"
                      >
                        <i className="bi bi-trash-fill"></i>
                      </button>
                    </div>
                  </div>
                }
                subtitle={section.subtitle}
                highlighted={section.highlighted}
                items={products.filter((p) => section.productIds.includes(p.id))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* MODAL EDITOR */}
      <SectionEditorModal
        visible={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        section={selectedSection}
        allProducts={products}
        onSave={handleSaveSection}
      />

      {/* MODAL AGREGAR SECCIÓN */}
      {isAddModalOpen && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <div className="modal-header-custom">
              <h3 className="modal-title-custom">Agregar Nueva Sección</h3>
              <button
                className="modal-close-btn"
                onClick={() => setIsAddModalOpen(false)}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="modal-body-custom">
              <div className="form-group-custom">
                <label className="form-label-custom">Título</label>
                <input
                  type="text"
                  className="form-input-custom"
                  placeholder="Ingrese el título de la sección"
                  value={newSection.title}
                  onChange={(e) => setNewSection({ ...newSection, title: e.target.value })}
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom">Subtítulo</label>
                <input
                  type="text"
                  className="form-input-custom"
                  placeholder="Ingrese el subtítulo (opcional)"
                  value={newSection.subtitle}
                  onChange={(e) => setNewSection({ ...newSection, subtitle: e.target.value })}
                />
              </div>

              <div className="form-group-custom checkbox-group">
                <label className="checkbox-label-custom">
                  <input
                    type="checkbox"
                    className="checkbox-input-custom"
                    checked={newSection.highlighted}
                    onChange={(e) => setNewSection({ ...newSection, highlighted: e.target.checked })}
                  />
                  <span className="checkbox-text">Destacar esta sección</span>
                </label>
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom">IDs de Productos</label>
                <input
                  type="text"
                  className="form-input-custom"
                  placeholder="Ej: 1,2,3,4"
                  value={newSection.productIds}
                  onChange={(e) =>
                    setNewSection({
                      ...newSection,
                      productIds: e.target.value.split(",").map((id) => id.trim()),
                    })
                  }
                />
                <small className="form-help-text">Separe los IDs con comas</small>
              </div>
            </div>

            <div className="modal-footer-custom">
              <button
                className="btn-secondary-custom"
                onClick={() => setIsAddModalOpen(false)}
              >
                Cancelar
              </button>
              <button
                className="btn-primary-custom"
                onClick={handleAddSection}
              >
                <i className="bi bi-plus-circle-fill"></i>
                Agregar Sección
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        /* HERO SECTION STYLES */
        .hero-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          position: relative;
          display: flex;
          align-items: center;
          padding: 4rem 0;
        }

        .hero-overlay {
          position: relative;
          width: 100%;
          z-index: 2;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(255,255,255,0.1) 0%, transparent 50%);
          z-index: 1;
        }

        .hero-content {
          text-align: center;
          color: white;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* LOGO SECTION */
        .logo-container {
          margin-bottom: 3rem;
          animation: fadeInDown 1s ease-out;
        }

        .hero-logo {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 4px solid rgba(255,255,255,0.3);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          transition: transform 0.3s ease;
        }

        .hero-logo:hover {
          transform: scale(1.05);
        }

        /* TITLE SECTION */
        .title-section {
          margin-bottom: 3rem;
          animation: fadeInUp 1s ease-out 0.2s both;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin: 0;
          text-shadow: 0 4px 8px rgba(0,0,0,0.3);
        }

        .title-underline {
          width: 100px;
          height: 4px;
          background: white;
          margin: 1.5rem auto;
          border-radius: 2px;
        }

        .hero-subtitle {
          font-size: clamp(1.25rem, 3vw, 2rem);
          font-weight: 500;
          margin: 0;
          opacity: 0.95;
          font-style: italic;
        }

        /* DESCRIPTION SECTION */
        .description-section {
          margin-bottom: 4rem;
          animation: fadeInUp 1s ease-out 0.4s both;
        }

        .hero-description {
  font-size: clamp(1.4rem, 2.5vw, 1.7rem); /* Aumentamos el tamaño mínimo, preferido y máximo */
  line-height: 1.8; /* Más espacio entre líneas para legibilidad */
  max-width: 900px; /* Permitimos más espacio horizontal */
  margin: 0 auto;
  opacity: 0.95; /* Levemente más visible */
  font-weight: 400; /* Más peso visual sin perder elegancia */
  font-family: 'Segoe UI', sans-serif; /* Aseguramos fuente clara */
}

        /* CARDS SECTION */
        .cards-container {
          margin-bottom: 4rem;
          animation: fadeInUp 1s ease-out 0.6s both;
        }

        .vision-mission-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .info-card {
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
          border: 1px solid rgba(255,255,255,0.2);
        }

        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
        }

        .card-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
          font-size: 1.5rem;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #dc2626;
          margin: 0 0 1rem;
          font-family: 'Segoe UI', sans-serif;
        }

        .card-description {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #374151;
          margin: 0;
          font-weight: 400;
        }

        /* CTA SECTION */
        .cta-section {
          animation: fadeInUp 1s ease-out 0.8s both;
        }

        .cta-button {
          background: white;
          color: #dc2626;
          border: none;
          padding: 1rem 3rem;
          font-size: 1.2rem;
          font-weight: 600;
          border-radius: 50px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.3);
          background: #f9fafb;
        }

        .cta-button:active {
          transform: translateY(0);
        }

        /* SECTIONS WRAPPER */
        .sections-wrapper {
          background: #f8fafc;
          min-height: 50vh;
          padding: 4rem 0;
        }

        .sections-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .sections-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
        }

        .sections-divider {
          width: 80px;
          height: 4px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          margin: 1rem auto 0;
          border-radius: 2px;
        }

        .section-item {
          margin-bottom: 3rem;
          background: white;
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
        }

        .section-item:hover {
          box-shadow: 0 8px 30px rgba(0,0,0,0.12);
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
          font-family: 'Segoe UI', sans-serif;
        }

        .section-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          width: 40px;
          height: 40px;
          border: none;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          font-size: 0.9rem;
        }

        .edit-btn {
          background: #3b82f6;
          color: white;
        }

        .edit-btn:hover {
          background: #2563eb;
          transform: scale(1.05);
        }

        .delete-btn {
          background: #ef4444;
          color: white;
        }

        .delete-btn:hover {
          background: #dc2626;
          transform: scale(1.05);
        }

        /* CUSTOM MODAL */
        .custom-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1050;
          padding: 1rem;
        }

        .custom-modal {
          background: white;
          border-radius: 20px;
          width: 100%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          animation: modalSlideIn 0.3s ease-out;
        }

        .modal-header-custom {
          padding: 2rem 2rem 1rem;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .modal-title-custom {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
        }

        .modal-close-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: #f3f4f6;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          transition: all 0.2s ease;
        }

        .modal-close-btn:hover {
          background: #e5e7eb;
          color: #374151;
        }

        .modal-body-custom {
          padding: 2rem;
        }

        .form-group-custom {
          margin-bottom: 1.5rem;
        }

        .form-label-custom {
          display: block;
          font-size: 0.9rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .form-input-custom {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.2s ease;
          background: #f9fafb;
        }

        .form-input-custom:focus {
          outline: none;
          border-color: #dc2626;
          background: white;
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .checkbox-group {
          display: flex;
          align-items: center;
        }

        .checkbox-label-custom {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          font-size: 1rem;
          color: #374151;
        }

        .checkbox-input-custom {
          width: 20px;
          height: 20px;
          accent-color: #dc2626;
        }

        .form-help-text {
          display: block;
          margin-top: 0.5rem;
          font-size: 0.85rem;
          color: #6b7280;
          font-style: italic;
        }

        .modal-footer-custom {
          padding: 1rem 2rem 2rem;
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
        }

        .btn-secondary-custom {
          padding: 0.75rem 1.5rem;
          border: 2px solid #e5e7eb;
          background: white;
          color: #6b7280;
          border-radius: 10px;
          font-weight: 600;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .btn-secondary-custom:hover {
          border-color: #d1d5db;
          color: #374151;
        }

        .btn-primary-custom {
          padding: 0.75rem 1.5rem;
          border: none;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: white;
          border-radius: 10px;
          font-weight: 600;
          transition: all 0.2s ease;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-primary-custom:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 15px rgba(220, 38, 38, 0.3);
        }

        /* ANIMATIONS */
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .hero-content {
            padding: 0 1rem;
          }
          
          .vision-mission-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .info-card {
            padding: 2rem 1.5rem;
          }
          
          .section-header {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .custom-modal {
            margin: 1rem;
          }
          
          .modal-footer-custom {
            flex-direction: column;
          }
          
          .btn-secondary-custom,
          .btn-primary-custom {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </DefaultLayout>
  );
};

export default Home;