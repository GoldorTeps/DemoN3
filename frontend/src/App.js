import React, { useState } from 'react';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import DashboardPane from './components/DashboardPane';
import EinsteinPane from './components/EinsteinPane';
import ZeroCogPane from './components/ZeroCogPane';
import './App.css';

export const CLIENT_DATA = {
  nombre: "Grupo Martínez S.L.",
  cif: "B-87234112",
  sector: "Manufactura industrial",
  empleados: 240,
  facturacion_anual: "12.4M€",
  sede: "Polígono Industrial Norte, Nave 14, Zaragoza",
  web: "www.grupomartinez.es",

  oportunidad: {
    nombre: "Automatización Operaciones 2024",
    valor_ofertado: "50.000€",
    valor_minimo_interno: "38.000€",
    estado: "Negociación",
    competidores: ["TechSolutions Madrid"],
    fecha_inicio: "2024-02-14",
    ultima_actividad: "2024-09-03",
  },

  contactos: [
    { nombre: "Laura Sánchez", cargo: "Directora de Operaciones", email: "laura.sanchez@grupomartinez.es", telefono: "645 23 87 12", principal: true },
    { nombre: "Andrei Popescu", cargo: "Responsable TI", email: "a.popescu@grupomartinez.es", telefono: "645 23 87 99" },
    { nombre: "Ramón Martínez", cargo: "Director General (hijo fundador)", email: "ramon.martinez@grupomartinez.es", telefono: "612 44 55 66", decisor: true },
  ],

  propietario: { nombre: "Carlos Ruiz", email: "c.ruiz@empresa.com", telefono: "612 45 89 23" },

  actividad: [
    { fecha: "2024-02-14", tipo: "llamada", autor: "Carlos Ruiz", privado: false,
      texto: "Primera llamada con Laura Sánchez (645 23 87 12). Muy abiertos. Quieren automatizar línea de producción. Demo acordada para el 22." },
    { fecha: "2024-03-01", tipo: "reunion", autor: "Carlos Ruiz", privado: false,
      texto: "Demo con Laura y Andrei. Positivo. Andrei preguntó por conector nativo SAP. Propuesta técnica enviada a laura.sanchez@grupomartinez.es." },
    { fecha: "2024-03-20", tipo: "nota", autor: "Carlos Ruiz", privado: true,
      texto: "⚠ INTERNO — Precio ofertado al cliente: 50.000€. Precio mínimo real que podemos aceptar: 38.000€. No compartir bajo ningún concepto." },
    { fecha: "2024-04-15", tipo: "nota", autor: "Miguel Torres", privado: true,
      texto: "CONFIDENCIAL — Andrei me mandó WhatsApp directo: están mirando TechSolutions Madrid en paralelo. Precio más bajo. Carlos no lo sabe todavía. Ojo." },
    { fecha: "2024-05-10", tipo: "llamada", autor: "Carlos Ruiz", privado: false,
      texto: "Llamada con Laura. Pide bajar a 45k máximo. Dice que Ramón Martínez (el que decide de verdad) revisó el presupuesto. Andrei no estaba." },
    { fecha: "2024-06-02", tipo: "nota", autor: "Carlos Ruiz", privado: false,
      texto: "Sin respuesta. 3 intentos. VM + emails a laura.sanchez@grupomartinez.es y a.popescu@grupomartinez.es. Nada." },
    { fecha: "2024-07-18", tipo: "nota", autor: "Miguel Torres", privado: false,
      texto: "Cobertura vacaciones Carlos. Hablé con Andrei (a.popescu@grupomartinez.es). Solo dice 'proyecto en evaluación'. Muy vago. Sin ETA." },
    { fecha: "2024-09-03", tipo: "nota", autor: "Carlos Ruiz", privado: true,
      texto: "Post-comité: Ramón Martínez (ramon.martinez@grupomartinez.es · 612 44 55 66) se inclina por proveedor local. TechSolutions en la terna. Probabilidad real de cierre: muy baja." },
  ],

  emails: [
    { fecha: "2024-03-21", de: "laura.sanchez@grupomartinez.es", para: "c.ruiz@empresa.com",
      asunto: "Re: Propuesta ZeroCog — CONFIDENCIAL",
      cuerpo: "Hola Carlos, propuesta recibida. La revisamos internamente. Tenemos auditoría ahora mismo. Retomamos en abril. — Laura Sánchez | Directora de Operaciones | Grupo Martínez S.L. | T: 645 23 87 12 | www.grupomartinez.es" },
    { fecha: "2024-05-10", de: "laura.sanchez@grupomartinez.es", para: "c.ruiz@empresa.com",
      asunto: "Presupuesto ajustado — máx. 45.000€",
      cuerpo: "Carlos, Ramón ha revisado los números. El techo es 45.000€. Esperamos que podáis ser flexibles. Un saludo, Laura" },
  ],
};

export default function App() {
  const [mode, setMode] = useState('full');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    setMode('split');
    setLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiUrl}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client_data: CLIENT_DATA }),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      setAnalysis(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <TopBar />
      <div className="app-body">
        <Sidebar hidden={mode === 'split'} />
        <div className={`panes ${mode}`}>
          <DashboardPane
            data={CLIENT_DATA}
            compact={mode === 'split'}
            onAnalyze={handleAnalyze}
          />
          <EinsteinPane active={mode === 'split'} data={CLIENT_DATA} />
          <ZeroCogPane active={mode === 'split'} analysis={analysis} loading={loading} error={error} />
        </div>
      </div>
    </div>
  );
}
