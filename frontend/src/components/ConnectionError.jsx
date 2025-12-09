import { useState, useEffect } from "react";
import "../styles/Error.css";

export default function ConnectionError() {
  return (
    <div className="error-container">
      <div className="error-box">
        <h1>❌ Error de Conexión</h1>
        <p>No se puede conectar al servidor backend.</p>
        <p className="error-details">
          Asegúrate de que el backend esté corriendo en: <strong>http://localhost:7777</strong>
        </p>
        <p>Pasos para iniciar el backend:</p>
        <ol>
          <li>Abre una terminal en la carpeta del backend</li>
          <li>Ejecuta: <code>npm run dev</code></li>
          <li>Recarga esta página (F5)</li>
        </ol>
      </div>
    </div>
  );
}
