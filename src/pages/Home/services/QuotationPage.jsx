import React, { useEffect, useState } from "react";
import DefaultLayout from "../../../components/templates/DefaultLayout";
import { fetchMaterials } from "./materialService";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./style.css";
import logo from "../../../components/atoms/Image/logomasnombre.png";
import { useNavigate } from "react-router-dom";
import { createQuotation } from "./quotationService";
const QuotationPage = () => {
  const [materials, setMaterials] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [color, setColor] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [windows, setWindows] = useState([]);
  const [approximateTotal, setApproximateTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMaterials().then(setMaterials);
  }, []);

  const handleAddWindow = () => {
    const parsedWidth = parseFloat(width);
    const parsedHeight = parseFloat(height);

    if (!selectedMaterial || !color || isNaN(parsedWidth) || isNaN(parsedHeight)) return;

    const area = parsedWidth * parsedHeight;
    const price = area * selectedMaterial.pricePerM2;

    const newWindow = {
      materialName: selectedMaterial.name,
      color,
      width: parsedWidth,
      height: parsedHeight,
      price,
    };

    setWindows((prev) => [...prev, newWindow]);
    setApproximateTotal((prev) => prev + price);
    setWidth("");
    setHeight("");
  };

  const handleGeneratePDF = async () => {
  // Primero, crea la cotización en la base de datos
  try {
    const newQuotation = {
      description: "Cotización generada automáticamente por el usuario 1", // Descripción predeterminada
      status: "pendiente", // Estado de la cotización
      estimatedTotal: approximateTotal, // Total calculado en el formulario
      userId: 1, // ID del usuario (por defecto, puede cambiar si es necesario)
    };

    // Llamada al servicio para crear la cotización en la base de datos
    await createQuotation(newQuotation); // Esto guarda la cotización

    // Luego, generas el PDF como ya lo haces
    const doc = new jsPDF();

    // Generar el PDF (esto es tal como lo tenías antes)
    doc.setFillColor(124, 0, 0); // Rojo oscuro
    doc.rect(0, 0, 210, 30, 'F'); // Fondo del encabezado

    // Logo en el encabezado
    doc.addImage(logo, 'PNG', 10, 5, 20, 20);

    // Título y texto
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Cortinas DecoPococí", 35, 18);

    // Contenido del PDF
    doc.setTextColor(0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Cotización automática aproximada", 14, 40);

    // Tabla de materiales
    autoTable(doc, {
      startY: 75,
      head: [["Material", "Color", "Ancho (m)", "Alto (m)", "Precio estimado"]],
      body: windows.map((win) => [
        win.materialName,
        win.color,
        win.width,
        win.height,
        `c${win.price.toFixed(2)}`,
      ]),
      theme: "grid",
      headStyles: {
        fillColor: [124, 0, 0],
        textColor: 255,
        fontStyle: "bold",
        halign: "center",
      },
      bodyStyles: {
        halign: "center",
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
    });

    // Total al final
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Total Aproximado: c${approximateTotal.toFixed(2)}`, 14, doc.lastAutoTable.finalY + 10);

    // Guardar el PDF
    doc.save("cotizacion_decopococi.pdf");
  } catch (error) {
    console.error("Error al crear la cotización:", error);
  }
};

  return (
    <DefaultLayout>
      <div className="container my-4">
        {/* Botones de administración arriba a la derecha */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3">Servicio de Cotización</h1>
          <div style={{ marginRight: '20px' }}>
            <button
              className="btn"
              style={{ backgroundColor: '#7C0000', color: 'white' }}
              onClick={() => navigate('/QuotationActive')}
            >
              Administrar Cotizaciones Activas
            </button>
            <button
              className="btn"
              style={{ backgroundColor: '#7C0000', color: 'white', marginLeft: '10px' }}
              onClick={() => navigate('/adminMaterial')}
            >
              Administrar Materia Prima
            </button>
          </div>
        </div>

        {/* Sección WhatsApp */}
        <div className="header-service mb-4 text-center">
          <div className="header-description">
            <p>
              Muchas gracias por estar interesado en nuestros productos, para una cotización humana y personalizada presione el siguiente botón para contactar con un agente de ventas vía WhatsApp.
            </p>
            <a
              className="btn"
              href="https://wa.me/50686714763"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: "18px", padding: "15px 40px", backgroundColor: '#7C0000', color: 'white' }}
            >
              Contactar agente (WhatsApp)
            </a>
          </div>
        </div>

        {/* Línea de separación */}
        <hr style={{ border: "1px solid #ccc", marginBottom: "20px" }} />

        {/* Formulario de cotización */}
        <h2>Cotización automática APROXIMADA (solo cortinas de tela, para otros productos contactar por whatsapp)</h2>

        <div className="mb-3">
          <label className="form-label">Material:</label>
          <select
            className="form-select"
            onChange={(e) => {
              const material = materials.find((m) => m.id === parseInt(e.target.value));
              setSelectedMaterial(material || null);
              setColor("");
            }}
            value={selectedMaterial?.id || ""}
          >
            <option value="">Seleccione un material</option>
            {materials.map((mat) => (
              <option key={mat.id} value={mat.id}>
                {mat.name} - {mat.description}
              </option>
            ))}
          </select>
        </div>

        {selectedMaterial && (
          <>
            <div className="mb-3">
              <label className="form-label">Color disponible:</label>
              <div className="d-flex flex-wrap gap-2">
                {JSON.parse(selectedMaterial.colors).map((hex, i) => (
                  <div
                    key={i}
                    onClick={() => setColor(hex)}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      backgroundColor: hex,
                      border: color === hex ? "3px solid black" : "1px solid #ccc",
                      cursor: "pointer",
                    }}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label">Ancho (m)</label>
                <input
                  type="number"
                  className="form-control"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Alto (m)</label>
                <input
                  type="number"
                  className="form-control"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
              </div>
            </div>

            <button
              className="btn"
              style={{ backgroundColor: '#7C0000', color: 'white', marginTop: '10px' }}
              onClick={handleAddWindow}
            >
              Agregar ventana
            </button>
          </>
        )}

        <h5>Ventanas agregadas:</h5>
        <ul>
          {windows.map((win, i) => (
            <li key={i} className="d-flex align-items-center gap-2">
              {win.materialName} -
              <span
                style={{
                  display: "inline-block",
                  width: 15,
                  height: 15,
                  backgroundColor: win.color,
                  borderRadius: "50%",
                  border: "1px solid #000",
                }}
                title={win.color}
              />
              | {win.width}m x {win.height}m = ₡{win.price.toFixed(2)}
            </li>
          ))}
        </ul>

        <div className="alert" style={{ backgroundColor: "#808080", color: "#fff" }}>
          <strong>Precio APROXIMADO:</strong> ₡{approximateTotal.toFixed(2)}
        </div>

        <button
          className="btn"
          style={{ backgroundColor: '#7C0000', color: 'white' }}
          onClick={handleGeneratePDF}
        >
          Generar cotización
        </button>
      </div>
    </DefaultLayout>
  );
};

export default QuotationPage;
