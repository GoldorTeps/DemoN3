import React, { useEffect, useState } from 'react';
import { AlertTriangle, Cpu, TrendingUp, Calendar, Target } from 'lucide-react';
import './EinsteinPane.css';

const RAW_SNIPPETS = [
  { label: 'Contacto',  value: 'Laura Sánchez · 645 23 87 12' },
  { label: 'Email',     value: 'laura.sanchez@grupomartinez.es' },
  { label: 'Nota int.', value: 'Mínimo real: 38.000€ — no compartir' },
  { label: 'Decisor',   value: 'Ramón Martínez · 612 44 55 66' },
  { label: 'Compet.',   value: 'TechSolutions Madrid (confid.)' },
  { label: 'Email int.', value: 'ramon.martinez@grupomartinez.es' },
];

const EINSTEIN_RESPONSE = [
  { icon: TrendingUp, label: 'Probabilidad de cierre',   value: '67%',           note: 'Estimación estática' },
  { icon: Calendar,   label: 'Siguiente contacto',       value: 'En 7 días',     note: 'Basado en promedio histórico' },
  { icon: Target,     label: 'Fase actual',              value: 'Negociación',   note: 'Sin cambios detectados' },
  { icon: Cpu,        label: 'Acción recomendada',       value: 'Enviar email',  note: 'Plantilla genérica · Sec. 3B' },
];

export default function EinsteinPane({ active }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) { setStep(0); return; }
    const t = setTimeout(() => setStep(1), 300);
    const t2 = setTimeout(() => setStep(2), 1600);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [active]);

  return (
    <div className="einstein-pane">
      <div className="ep-header">
        <div className="ep-logo">
          <Cpu size={15} />
          <span>Einstein AI</span>
        </div>
        <span className="ep-brand">Salesforcs · Einstein</span>
      </div>

      {/* Warning: datos sin filtrar */}
      <div className={`ep-warning ${step >= 1 ? 'visible' : ''}`}>
        <AlertTriangle size={14} />
        <div>
          <div className="ep-warn-title">Datos enviados sin filtrar</div>
          <div className="ep-warn-sub">Información sensible incluida en el contexto</div>
        </div>
      </div>

      {/* Raw data stream */}
      <div className={`ep-raw-block ${step >= 1 ? 'visible' : ''}`}>
        <div className="ep-raw-label">↑ Enviado a Einstein (raw)</div>
        {RAW_SNIPPETS.map((s, i) => (
          <div
            key={i}
            className="ep-raw-row"
            style={{ animationDelay: `${0.3 + i * 0.12}s` }}
          >
            <span className="ep-raw-key">{s.label}</span>
            <span className="ep-raw-val">{s.value}</span>
          </div>
        ))}
      </div>

      {/* Response */}
      <div className={`ep-response ${step >= 2 ? 'visible' : ''}`}>
        <div className="ep-response-label">↓ Respuesta Einstein</div>
        {EINSTEIN_RESPONSE.map(({ icon: Icon, label, value, note }, i) => (
          <div key={i} className="ep-metric" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="ep-metric-icon"><Icon size={13} /></div>
            <div className="ep-metric-body">
              <span className="ep-metric-label">{label}</span>
              <span className="ep-metric-value">{value}</span>
              <span className="ep-metric-note">{note}</span>
            </div>
          </div>
        ))}

        <div className="ep-generic-note">
          <AlertTriangle size={11} />
          Sin acceso a historial interno ni casos similares.
          Respuesta basada únicamente en datos del CRM actual.
        </div>
      </div>
    </div>
  );
}
