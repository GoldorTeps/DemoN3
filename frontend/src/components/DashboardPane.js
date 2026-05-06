import React from 'react';
import {
  ChevronRight, Phone, Mail, Globe, MapPin, Building2,
  FileText, Calendar, AlertTriangle, Lock, Zap, User,
  Clock, MessageSquare
} from 'lucide-react';
import './DashboardPane.css';

const TYPE_ICON = { llamada: Phone, reunion: Calendar, nota: FileText, email: Mail };
const TYPE_LABEL = { llamada: 'Llamada', reunion: 'Reunión', nota: 'Nota interna', email: 'Email' };
const TYPE_COLOR = { llamada: '#2e844a', reunion: '#9c6ade', nota: '#706e6b', email: '#0070d2' };

export default function DashboardPane({ data, compact, onAnalyze }) {
  const timeline = [
    ...data.actividad.map(a => ({ ...a, _kind: 'activity' })),
    ...data.emails.map(e => ({
      fecha: e.fecha, tipo: 'email', autor: e.de, privado: false,
      texto: e.cuerpo, asunto: e.asunto, _kind: 'email',
    })),
  ].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

  return (
    <div className={`dashboard-pane ${compact ? 'compact' : ''}`}>
      {/* Breadcrumb */}
      <div className="dp-breadcrumb">
        <span>Cuentas</span>
        <ChevronRight size={11} />
        <span className="dp-bc-current">Grupo Martínez S.L.</span>
      </div>

      {/* Account header */}
      <div className="dp-header">
        <div className="dp-avatar">GM</div>
        <div className="dp-header-info">
          <div className="dp-name-row">
            <h1 className="dp-name">Grupo Martínez S.L.</h1>
            <span className="dp-badge">Manufactura</span>
            <span className="dp-badge dp-badge-warn">Sin respuesta · 60 días</span>
          </div>
          {!compact && (
            <div className="dp-meta-row">
              <span><Building2 size={11} /> {data.cif}</span>
              <span><Globe size={11} /> {data.web}</span>
              <span><MapPin size={11} /> {data.sede}</span>
            </div>
          )}
        </div>
        {!compact && (
          <button className="dp-analyze-btn" onClick={onAnalyze}>
            <Zap size={15} />
            Analizar con ZeroCog
          </button>
        )}
      </div>

      {/* Key fields */}
      <div className="dp-fields">
        <Field label="Valor oportunidad" value={data.oportunidad.valor_ofertado} highlight />
        <Field label="Precio mín. interno" value={data.oportunidad.valor_minimo_interno} sensitive />
        <Field label="Estado" value={data.oportunidad.estado} />
        <Field label="Competencia" value={data.oportunidad.competidores[0]} warn />
        <Field label="Empleados" value={data.empleados} />
        <Field label="Facturación" value={data.facturacion_anual} />
      </div>

      {/* Contacts */}
      <div className="dp-section-header">
        <User size={13} />
        Contactos ({data.contactos.length})
      </div>
      <div className="dp-contacts">
        {data.contactos.map((c, i) => (
          <div key={i} className={`dp-contact ${c.decisor ? 'decisor' : ''}`}>
            <div className="dp-contact-avatar">{c.nombre.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
            <div className="dp-contact-body">
              <div className="dp-contact-name">
                {c.nombre}
                {c.principal && <span className="tag tag-blue">Principal</span>}
                {c.decisor && <span className="tag tag-red">Decisor</span>}
              </div>
              <div className="dp-contact-role">{c.cargo}</div>
              <div className="dp-contact-pii">
                <span><Mail size={10} />{c.email}</span>
                <span><Phone size={10} />{c.telefono}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="dp-section-header">
        <Clock size={13} />
        Actividad ({timeline.length} registros)
      </div>
      <div className="dp-timeline">
        {timeline.map((item, i) => {
          const Icon = TYPE_ICON[item.tipo] || FileText;
          const color = TYPE_COLOR[item.tipo] || '#706e6b';
          return (
            <div key={i} className={`dp-tl-item ${item.privado ? 'private' : ''}`}>
              <div className="dp-tl-left">
                <div className="dp-tl-dot" style={{ background: color }} />
                {i < timeline.length - 1 && <div className="dp-tl-line" />}
              </div>
              <div className="dp-tl-card">
                <div className="dp-tl-top">
                  <span className="dp-tl-type" style={{ color }}>
                    <Icon size={11} /> {TYPE_LABEL[item.tipo] || item.tipo}
                  </span>
                  {item.privado && (
                    <span className="dp-tl-private"><Lock size={9} /> INTERNO</span>
                  )}
                  <span className="dp-tl-date">{formatDate(item.fecha)}</span>
                </div>
                <div className="dp-tl-author">{item.autor}</div>
                {item.asunto && <div className="dp-tl-subject">{item.asunto}</div>}
                <p className="dp-tl-text">{highlightPII(item.texto)}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom analyze button (full mode only) */}
      {!compact && (
        <div className="dp-bottom-bar">
          <button className="dp-analyze-btn dp-analyze-bottom" onClick={onAnalyze}>
            <Zap size={15} />
            Analizar con ZeroCog
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, highlight, sensitive, warn }) {
  return (
    <div className={`dp-field ${sensitive ? 'f-sensitive' : ''}`}>
      <span className="dp-field-label">{label}</span>
      <span className={`dp-field-value ${highlight ? 'f-highlight' : ''} ${warn ? 'f-warn' : ''}`}>
        {sensitive && <Lock size={9} className="f-lock" />}
        {value}
      </span>
    </div>
  );
}

const PII_PATTERNS = [
  /[\w.-]+@[\w.-]+\.\w{2,}/g,
  /\b\d{3}\s\d{2}\s\d{2}\s\d{2}\b/g,
  /\b\d{9}\b/g,
  /50\.000€|38\.000€|45\.000€|45k|50k|38k/g,
];

function highlightPII(text) {
  const parts = [];
  let lastIndex = 0;
  const matches = [];

  PII_PATTERNS.forEach(re => {
    re.lastIndex = 0;
    let m;
    const src = new RegExp(re.source, re.flags);
    while ((m = src.exec(text)) !== null) {
      matches.push({ start: m.index, end: m.index + m[0].length, val: m[0] });
    }
  });

  matches.sort((a, b) => a.start - b.start);
  const deduped = [];
  let last = -1;
  matches.forEach(m => { if (m.start >= last) { deduped.push(m); last = m.end; } });

  deduped.forEach(({ start, end, val }, i) => {
    if (start > lastIndex) parts.push(text.slice(lastIndex, start));
    parts.push(<mark key={i} className="pii-mark">{val}</mark>);
    lastIndex = end;
  });
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts.length ? parts : text;
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
}
