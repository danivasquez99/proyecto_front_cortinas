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

  // Fallback sencillo de alerta nativa
  const showError = (message) => {
    window.alert(message);
  };

  const handleAddWindow = () => {
    const parsedWidth = parseFloat(width);
    const parsedHeight = parseFloat(height);

    if (!selectedMaterial) {
      showError("Por favor, seleccione un material antes de agregar una ventana.");
      return;
    }
    if (!color) {
      showError("Debe seleccionar un color para la ventana.");
      return;
    }
    if (isNaN(parsedWidth) || isNaN(parsedHeight) || parsedWidth <= 0 || parsedHeight <= 0) {
      showError("Debe ingresar valores válidos para el ancho y alto.");
      return;
    }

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
  if (windows.length === 0) {
    showError("Debe agregar al menos una ventana para generar la cotización.");
    return;
  }

  try {
    const newQuotation = {
      description: "Cotización generada automáticamente por el usuario 1",
      status: "pendiente",
      estimatedTotal: approximateTotal,
      userId: 1,
    };

    await createQuotation(newQuotation);

    // Aquí mostramos la alerta nativa de éxito
    window.alert("Cotizacion generada con exito");

    const doc = new jsPDF();
    doc.setFillColor(124, 0, 0);
    doc.rect(0, 0, 210, 30, "F");
    doc.addImage(logo, "PNG", 10, 5, 20, 20);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Cortinas DecoPococí", 35, 18);

    doc.setTextColor(0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Cotización automática aproximada", 14, 40);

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
      bodyStyles: { halign: "center" },
      alternateRowStyles: { fillColor: [245, 245, 245] },
    });

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(
      `Total Aproximado: c${approximateTotal.toFixed(2)}`,
      14,
      doc.lastAutoTable.finalY + 10
    );
    doc.save("cotizacion_decopococi.pdf");
  } catch (error) {
    console.error("Error al crear la cotización:", error);
    showError("Error al generar la cotización en PDF.");
  }
};


  return (
    <DefaultLayout>
      <div className="container my-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3">Servicio de Cotización</h1>
        </div>

        <div className="header-service mb-4 text-center">
          <p>
            Muchas gracias por estar interesado en nuestros productos, para una
            cotización humana y personalizada presione el siguiente botón
            para contactar con un agente de ventas vía WhatsApp.
          </p>
          <a
            className="btn"
            href="https://wa.me/50686714763"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "18px",
              padding: "15px 40px",
              backgroundColor: "#7C0000",
              color: "white",
            }}
          >
            Contactar agente (WhatsApp)
          </a>
        </div>

        <hr style={{ border: "1px solid #ccc", marginBottom: "20px" }} />

        <h2>
          Cotización automática APROXIMADA (solo cortinas de tela, para otros
          productos contactar por whatsapp)
        </h2>

        <div className="mb-3">
          <label className="form-label">Material:</label>
          <select
            className="form-select"
            value={selectedMaterial?.id || ""}
            onChange={(e) => {
              const mat = materials.find((m) => m.id === parseInt(e.target.value));
              setSelectedMaterial(mat || null);
              setColor("");
            }}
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
              style={{ backgroundColor: "#7C0000", color: "white", marginTop: 10 }}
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
              {win.materialName} –{" "}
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
              />{" "}
              | {win.width}m x {win.height}m = ₡{win.price.toFixed(2)}
            </li>
          ))}
        </ul>

        <div className="alert" style={{ backgroundColor: "#808080", color: "#fff" }}>
          <strong>Precio APROXIMADO:</strong> ₡{approximateTotal.toFixed(2)}
        </div>

        <button
          className="btn"
          style={{ backgroundColor: "#7C0000", color: "white" }}
          onClick={handleGeneratePDF}
          disabled={windows.length === 0}
        >
          Generar cotización
        </button>
      </div>
    </DefaultLayout>
  );
};

export default QuotationPage;
