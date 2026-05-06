import React, { useEffect, useState } from 'react';
import { Shield, Zap, CheckCircle2, AlertTriangle, ArrowRight, TrendingUp, Loader2 } from 'lucide-react';
import './ZeroCogPane.css';

const TRANSFORMS = [
  { before: 'Laura Sánchez',                     after: 'Persona_1' },
  { before: 'Andrei Popescu',                    after: 'Persona_2' },
  { before: 'Ramón Martínez',                    after: 'Persona_3' },
  { before: 'laura.sanchez@grupomartinez.es',    after: '[protegido]' },
  { before: 'ramon.martinez@grupomartinez.es',   after: '[protegido]' },
  { before: 'Grupo Martínez S.L.',               after: 'Org_1' },
  { before: 'TechSolutions Madrid',              after: 'Org_2' },
  { before: '50.000€ / 38.000€',                 after: 'Valor_X' },
  { before: '645 23 87 12 · 612 44 55 66',       after: '[protegido]' },
];

const URGENCY = {
  alta:  { color: '#c23934', bg: '#fef0ef', label: 'Alta urgencia' },
  media: { color: '#c77400', bg: '#fff3e0', label: 'Urgencia media' },
  baja:  { color: '#2e844a', bg: '#d4f0db', label: 'Baja urgencia' },
};

export default function ZeroCogPane({ active, analysis, loading, error }) {
  const [shieldStep, setShieldStep] = useState(0);

  useEffect(() => {
    if (!active) { setShieldStep(0); return; }
    const t = setTimeout(() => setShieldStep(1), 500);
    return () => clearTimeout(t);
  }, [active]);

  const urg = URGENCY[analysis?.urgencia] || URGENCY.media;

  return (
    <div className="zerocog-pane">
      {/* Header */}
      <div className="zp-header">
        <div className="zp-logo">
          <Zap size={15} />
          <span>ZeroCog</span>
        </div>
        <span className="zp-tagline">Capa de memoria · Privacy-first</span>
      </div>

      {/* Shield transformation */}
      <div className={`zp-shield-block ${shieldStep >= 1 ? 'visible' : ''}`}>
        <div className="zp-shield-title">
          <Shield size={13} />
          Anonimizando antes de procesar
        </div>
        <div className="zp-transforms">
          {TRANSFORMS.map((t, i) => (
            <div key={i} className="zp-transform-row" style={{ animationDelay: `${0.4 + i * 0.09}s` }}>
              <span className="zp-before">{t.before}</span>
              <ArrowRight size={10} className="zp-arrow" />
              <span className="zp-after">{t.after}</span>
            </div>
          ))}
        </div>
        <div className="zp-shield-ok">
          <CheckCircle2 size={12} />
          Datos protegidos · Enviando versión segura
        </div>
      </div>

      {/* Response area */}
      <div className="zp-response-area">
        {loading && <LoadingState />}
        {error && <ErrorState error={error} />}
        {analysis && !loading && <AnalysisResult analysis={analysis} urg={urg} />}
      </div>

      {/* Privacy footer */}
      <div className="zp-footer">
        <Shield size={12} />
        Datos procesados por ZeroCog · Sin exposición de información sensible
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="zp-loading">
      <div className="zp-spinner">
        <Loader2 size={20} className="spin" />
      </div>
      <p>Consultando memoria ZeroCog...</p>
    </div>
  );
}

function ErrorState({ error }) {
  return (
    <div className="zp-error">
      <AlertTriangle size={20} />
      <p>Error al conectar con el backend</p>
      <span>{error}</span>
    </div>
  );
}

function AnalysisResult({ analysis, urg }) {
  return (
    <div className="zp-result">
      <div className="zp-result-label">↓ Análisis desde memoria ZeroCog</div>

      {/* Urgency + close probability */}
      <div className="zp-chips">
        <div className="zp-chip" style={{ background: urg.bg }}>
          <span className="zp-chip-label">Urgencia</span>
          <span className="zp-chip-value" style={{ color: urg.color }}>{urg.label}</span>
        </div>
        <div className="zp-chip" style={{ background: '#e3f0ff' }}>
          <span className="zp-chip-label">Prob. cierre 30d</span>
          <span className="zp-chip-value" style={{ color: '#0070d2' }}>{analysis.probabilidad_cierre}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="zp-card">
        <div className="zp-card-title"><TrendingUp size={12} /> Estado de la cuenta</div>
        <p className="zp-card-text">{analysis.resumen}</p>
      </div>

      {/* Blockers */}
      {analysis.bloqueos?.length > 0 && (
        <div className="zp-card">
          <div className="zp-card-title"><AlertTriangle size={12} /> Qué frenó el avance</div>
          <ul className="zp-list zp-list-red">
            {analysis.bloqueos.map((b, i) => <li key={i}><AlertTriangle size={10} />{b}</li>)}
          </ul>
        </div>
      )}

      {/* What worked */}
      {analysis.lo_que_funciono?.length > 0 && (
        <div className="zp-card">
          <div className="zp-card-title"><CheckCircle2 size={12} /> Lo que funcionó</div>
          <ul className="zp-list zp-list-green">
            {analysis.lo_que_funciono.map((w, i) => <li key={i}><CheckCircle2 size={10} />{w}</li>)}
          </ul>
        </div>
      )}

      {/* Next step */}
      <div className="zp-next-step">
        <div className="zp-next-icon"><ArrowRight size={14} /></div>
        <div>
          <div className="zp-next-label">Siguiente paso recomendado</div>
          <p className="zp-next-text">{analysis.siguiente_paso}</p>
        </div>
      </div>
    </div>
  );
}
