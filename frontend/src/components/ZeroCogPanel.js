import React from 'react';
import {
  X, Shield, Zap, AlertTriangle, CheckCircle2,
  ArrowRight, TrendingUp, Clock, ChevronRight,
  Loader2
} from 'lucide-react';
import './ZeroCogPanel.css';

const URGENCY_CONFIG = {
  alta: { color: '#c23934', bg: '#fef0ef', label: 'Alta urgencia' },
  media: { color: '#c77400', bg: '#fff3e0', label: 'Urgencia media' },
  baja: { color: '#2e844a', bg: '#d4f0db', label: 'Baja urgencia' },
};

export default function ZeroCogPanel({ open, onClose, analysis, loading, error }) {
  return (
    <aside className={`zerocog-panel ${open ? 'open' : ''}`}>
      <div className="panel-header">
        <div className="panel-title">
          <Zap size={16} className="panel-zap" />
          <span>Análisis ZeroCog</span>
        </div>
        <button className="panel-close" onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      <div className="panel-body">
        {loading && <LoadingState />}
        {error && <ErrorState error={error} />}
        {analysis && !loading && <AnalysisContent analysis={analysis} />}
        {!loading && !error && !analysis && <IdleState />}
      </div>

      <div className="panel-footer">
        <Shield size={13} className="footer-shield" />
        <span>Datos procesados por ZeroCog · Sin exposición de información sensible</span>
      </div>
    </aside>
  );
}

function LoadingState() {
  return (
    <div className="panel-loading">
      <div className="loading-animation">
        <div className="loading-ring" />
        <Zap size={20} className="loading-zap" />
      </div>
      <p className="loading-title">Analizando cuenta...</p>
      <div className="loading-steps">
        <LoadStep done text="Anonimizando datos sensibles" delay={0} />
        <LoadStep done text="Procesando historial de actividad" delay={400} />
        <LoadStep text="Consultando casos similares" delay={800} />
        <LoadStep text="Generando recomendaciones" delay={1200} />
      </div>
    </div>
  );
}

function LoadStep({ text, done, delay }) {
  const [active, setActive] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setActive(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div className={`load-step ${active ? 'active' : ''}`}>
      {active ? <CheckCircle2 size={12} /> : <div className="step-dot" />}
      <span>{text}</span>
    </div>
  );
}

function ErrorState({ error }) {
  return (
    <div className="panel-error">
      <AlertTriangle size={28} />
      <p>Error al contactar el servidor</p>
      <span>{error}</span>
    </div>
  );
}

function IdleState() {
  return (
    <div className="panel-idle">
      <Zap size={32} />
      <p>Haz clic en "Activar ZeroCog" para analizar esta cuenta</p>
    </div>
  );
}

function AnalysisContent({ analysis }) {
  const urgency = URGENCY_CONFIG[analysis.urgencia] || URGENCY_CONFIG.media;

  return (
    <div className="analysis-content">
      {/* Summary */}
      <Section icon={TrendingUp} title="Estado de la cuenta">
        <p className="summary-text">{analysis.resumen}</p>
        <div className="metrics-row">
          <Metric
            label="Urgencia"
            value={urgency.label}
            color={urgency.color}
            bg={urgency.bg}
          />
          <Metric
            label="Prob. cierre 30d"
            value={analysis.probabilidad_cierre}
            color="#0070d2"
            bg="#e3f0ff"
          />
        </div>
      </Section>

      {/* Blockers */}
      <Section icon={AlertTriangle} title="Qué bloqueó el avance" iconColor="#c23934">
        <ul className="analysis-list blockers">
          {analysis.bloqueos?.map((b, i) => (
            <li key={i}>
              <AlertTriangle size={12} />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* What worked */}
      <Section icon={CheckCircle2} title="Lo que funcionó" iconColor="#2e844a">
        <ul className="analysis-list winners">
          {analysis.lo_que_funciono?.map((w, i) => (
            <li key={i}>
              <CheckCircle2 size={12} />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Next step */}
      <Section icon={ArrowRight} title="Siguiente paso recomendado" iconColor="#6B46C1">
        <div className="next-step-card">
          <div className="next-step-icon">
            <ArrowRight size={16} />
          </div>
          <p>{analysis.siguiente_paso}</p>
        </div>
        <button className="btn-create-task">
          <Clock size={12} />
          Crear tarea automáticamente
        </button>
      </Section>
    </div>
  );
}

function Section({ icon: Icon, title, children, iconColor = '#706e6b' }) {
  return (
    <div className="analysis-section">
      <div className="section-title">
        <Icon size={14} style={{ color: iconColor }} />
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}

function Metric({ label, value, color, bg }) {
  return (
    <div className="metric-chip" style={{ background: bg }}>
      <span className="metric-label">{label}</span>
      <span className="metric-value" style={{ color }}>{value}</span>
    </div>
  );
}
