import React, { useState } from 'react';
import {
  ChevronRight, Phone, Mail, Globe, MapPin, Star,
  MoreHorizontal, Edit3, Share2, Printer, Plus,
  FileText, Calendar, MessageSquare, Activity,
  AlertCircle, Clock, User, Zap
} from 'lucide-react';
import './AccountView.css';

export default function AccountView({ clientData, onActivate, panelOpen }) {
  const [activeTab, setActiveTab] = useState('actividad');

  const urgencyColor = { alta: '#c23934', media: '#ff9a3c', baja: '#2e844a' };

  return (
    <div className="account-view">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span className="bc-item">Cuentas</span>
        <ChevronRight size={12} className="bc-sep" />
        <span className="bc-item bc-current">Grupo Martínez S.L.</span>
      </div>

      {/* Header */}
      <div className="account-header">
        <div className="account-header-left">
          <div className="account-avatar">GM</div>
          <div className="account-title-block">
            <div className="account-name-row">
              <h1 className="account-name">Grupo Martínez S.L.</h1>
              <span className="record-type">Cuenta</span>
              <button className="star-btn"><Star size={14} /></button>
            </div>
            <div className="account-meta">
              <span className="meta-chip">
                <Globe size={11} /> Manufactura industrial
              </span>
              <span className="meta-chip">
                <User size={11} /> Carlos Ruiz
              </span>
              <span className="meta-chip status-neg">
                <AlertCircle size={11} /> Sin respuesta · 60+ días
              </span>
            </div>
          </div>
        </div>

        <div className="account-header-right">
          <button className="btn-zerocog" onClick={onActivate} disabled={panelOpen}>
            <Zap size={15} />
            Activar ZeroCog
          </button>
          <button className="btn-action"><Edit3 size={13} /> Editar</button>
          <button className="btn-action"><Share2 size={13} /></button>
          <button className="btn-action"><Printer size={13} /></button>
          <button className="btn-action"><MoreHorizontal size={13} /></button>
        </div>
      </div>

      {/* Key Fields Strip */}
      <div className="key-fields">
        <FieldPill label="Oportunidad" value="50.000€" highlight />
        <FieldPill label="Estado" value="Negociación" />
        <FieldPill label="Empleados" value="240" />
        <FieldPill label="Facturación" value="12M€" />
        <FieldPill label="Últ. actividad" value="03/09/2024" warn />
        <FieldPill label="Contacto" value="Laura Sánchez" />
      </div>

      {/* Tabs */}
      <div className="tabs-bar">
        {['actividad', 'detalles', 'relacionados', 'noticias'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'actividad' && <ActivityTab data={clientData} />}
        {activeTab === 'detalles' && <DetailsTab data={clientData} />}
        {activeTab === 'relacionados' && <RelatedTab data={clientData} />}
        {activeTab === 'noticias' && <NewsTab />}
      </div>
    </div>
  );
}

function FieldPill({ label, value, highlight, warn }) {
  return (
    <div className={`field-pill ${highlight ? 'pill-highlight' : ''} ${warn ? 'pill-warn' : ''}`}>
      <span className="pill-label">{label}</span>
      <span className="pill-value">{value}</span>
    </div>
  );
}

function buildTimeline(data) {
  const items = [
    ...data.notas.map(n => ({ type: 'note', date: n.fecha, author: n.autor, text: n.texto })),
    ...data.emails_recibidos.map(e => ({ type: 'email', date: e.fecha, author: e.de, subject: e.asunto, text: e.extracto })),
  ];
  items.sort((a, b) => new Date(b.date) - new Date(a.date));

  const groups = [];
  let currentMonth = null;
  items.forEach(item => {
    const d = new Date(item.date);
    const monthKey = `${d.getFullYear()}-${d.getMonth()}`;
    const monthLabel = d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
      .replace(/^\w/, c => c.toUpperCase());
    if (monthKey !== currentMonth) {
      groups.push({ type: 'separator', label: monthLabel, key: monthKey });
      currentMonth = monthKey;
    }
    groups.push(item);
  });
  return groups;
}

function ActivityTab({ data }) {
  const [activeFilter, setActiveFilter] = React.useState('Todo');
  const allItems = buildTimeline(data);

  const filtered = activeFilter === 'Todo' ? allItems : allItems.filter(item => {
    if (item.type === 'separator') return true;
    if (activeFilter === 'Notas') return item.type === 'note';
    if (activeFilter === 'Emails') return item.type === 'email';
    return false;
  }).filter((item, i, arr) => {
    if (item.type !== 'separator') return true;
    const next = arr[i + 1];
    return next && next.type !== 'separator';
  });

  return (
    <div className="activity-layout">
      <div className="activity-feed">
        <div className="feed-header">
          <h3>Notas y actividad</h3>
          <button className="btn-sm btn-primary"><Plus size={12} /> Nueva nota</button>
        </div>

        <div className="activity-filters">
          {['Todo', 'Llamadas', 'Emails', 'Reuniones', 'Notas'].map(f => (
            <button
              key={f}
              className={`filter-chip ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >{f}</button>
          ))}
        </div>

        <div className="timeline">
          {filtered.map((item, i) =>
            item.type === 'separator'
              ? <MonthSeparator key={item.key} label={item.label} />
              : <TimelineItem key={`${item.type}-${item.date}-${i}`} {...item} />
          )}
        </div>
      </div>

      <div className="activity-sidebar">
        <SideCard title="Próximas tareas">
          <div className="empty-state-sm">
            <Calendar size={18} className="empty-icon" />
            <p>Sin tareas pendientes</p>
            <button className="btn-sm btn-outline"><Plus size={11} /> Nueva tarea</button>
          </div>
        </SideCard>

        <SideCard title="Reuniones">
          <div className="empty-state-sm">
            <Clock size={18} className="empty-icon" />
            <p>Sin reuniones programadas</p>
            <button className="btn-sm btn-outline"><Plus size={11} /> Nueva reunión</button>
          </div>
        </SideCard>

        <SideCard title="Contactos en la cuenta">
          <ContactRow name="Laura Sánchez" role="Directora de Operaciones" active />
          <ContactRow name="Andrei Popescu" role="Responsable TI" />
        </SideCard>

        <SideCard title="Oportunidades abiertas">
          <OpportunityRow
            name="Automatización operaciones 2024"
            value="50.000€"
            stage="Negociación"
            date="Sin cierre definido"
            warn
          />
        </SideCard>
      </div>
    </div>
  );
}

const TYPE_CONFIG = {
  note:    { icon: FileText,  color: '#706e6b', bg: '#f3f2f2', label: 'Nota' },
  email:   { icon: Mail,      color: '#0070d2', bg: '#e3f0ff', label: 'Email recibido' },
  call:    { icon: Phone,     color: '#2e844a', bg: '#d4f0db', label: 'Llamada' },
  meeting: { icon: Calendar,  color: '#9c6ade', bg: '#f0e8ff', label: 'Reunión' },
};

function MonthSeparator({ label }) {
  return (
    <div className="month-separator">
      <span className="month-label">{label}</span>
      <div className="month-line" />
    </div>
  );
}

function TimelineItem({ type, date, author, subject, text }) {
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.note;
  const Icon = cfg.icon;
  const d = new Date(date);
  const dayNum  = d.toLocaleDateString('es-ES', { day: '2-digit' });
  const weekDay = d.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '');
  const timeStr = d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });

  return (
    <div className="timeline-item">
      <div className="timeline-left">
        <div className="tl-date-col">
          <span className="tl-weekday">{weekDay}</span>
          <span className="tl-day">{dayNum}</span>
        </div>
        <div className="tl-connector">
          <div className="tl-dot" style={{ background: cfg.color }} />
          <div className="tl-line" />
        </div>
      </div>
      <div className="timeline-card">
        <div className="tl-card-header">
          <span className="tl-type-badge" style={{ background: cfg.bg, color: cfg.color }}>
            <Icon size={11} /> {cfg.label}
          </span>
          <span className="tl-author">{author}</span>
          <span className="tl-timestamp">{timeStr}</span>
        </div>
        {subject && <div className="tl-subject">{subject}</div>}
        <p className="tl-text">{text}</p>
      </div>
    </div>
  );
}

function SideCard({ title, children }) {
  return (
    <div className="side-card">
      <div className="side-card-header">
        <h4>{title}</h4>
        <button className="icon-btn-sm"><Plus size={13} /></button>
      </div>
      {children}
    </div>
  );
}

function ContactRow({ name, role, active }) {
  return (
    <div className="contact-row">
      <div className="contact-avatar">{name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
      <div className="contact-info">
        <span className="contact-name">{name}</span>
        <span className="contact-role">{role}</span>
      </div>
      {active && <span className="contact-active">Principal</span>}
    </div>
  );
}

function OpportunityRow({ name, value, stage, date, warn }) {
  return (
    <div className={`opp-row ${warn ? 'opp-warn' : ''}`}>
      <div className="opp-name">{name}</div>
      <div className="opp-meta">
        <span className="opp-value">{value}</span>
        <span className="opp-stage">{stage}</span>
      </div>
      <div className="opp-date">
        <Clock size={11} />
        {date}
        {warn && <AlertCircle size={11} className="warn-icon" />}
      </div>
    </div>
  );
}

function DetailsTab({ data }) {
  const fields = [
    { label: 'Nombre de cuenta', value: data.nombre },
    { label: 'Sector', value: data.sector },
    { label: 'Empleados', value: data.empleados },
    { label: 'Facturación anual', value: data.facturacion_anual },
    { label: 'Propietario', value: data.propietario_cuenta },
    { label: 'Contacto principal', value: data.contacto_principal },
    { label: 'Contacto secundario', value: data.contacto_secundario },
    { label: 'Primera contacto', value: data.fecha_primera_contacto },
    { label: 'Última actividad', value: data.ultima_actividad },
  ];

  return (
    <div className="details-grid">
      {fields.map(({ label, value }) => (
        <div key={label} className="detail-field">
          <label>{label}</label>
          <span>{value}</span>
        </div>
      ))}
    </div>
  );
}

function RelatedTab({ data }) {
  return (
    <div className="related-section">
      <div className="related-card">
        <h4>Casos similares</h4>
        {data.casos_similares.map((c, i) => (
          <div key={i} className="similar-case">
            <div className="case-header">
              <span className="case-company">{c.empresa}</span>
              <span className="badge badge-success">{c.resultado}</span>
            </div>
            <p>{c.notas}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsTab() {
  return (
    <div className="empty-state">
      <Globe size={32} className="empty-icon" />
      <p>No hay noticias recientes para esta cuenta.</p>
    </div>
  );
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
}
