import React, { useState } from 'react';
import {
  Home, Users, Building2, UserCheck, TrendingUp,
  BarChart2, Layout, Calendar, Mail, FileText,
  Briefcase, ChevronRight
} from 'lucide-react';
import './Sidebar.css';

const NAV_GROUPS = [
  {
    items: [
      { icon: Home, label: 'Inicio', active: false },
      { icon: Users, label: 'Leads', badge: '4' },
      { icon: Building2, label: 'Cuentas', active: true },
      { icon: UserCheck, label: 'Contactos' },
      { icon: TrendingUp, label: 'Oportunidades' },
      { icon: Briefcase, label: 'Casos' },
    ]
  },
  {
    label: 'ANÁLISIS',
    items: [
      { icon: BarChart2, label: 'Informes' },
      { icon: Layout, label: 'Paneles' },
    ]
  },
  {
    label: 'ACTIVIDAD',
    items: [
      { icon: Calendar, label: 'Calendario' },
      { icon: Mail, label: 'Bandeja de entrada' },
      { icon: FileText, label: 'Tareas' },
    ]
  }
];

export default function Sidebar({ hidden }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${hidden ? 'hidden' : ''}`}>
      <div className="sidebar-inner">
        {NAV_GROUPS.map((group, gi) => (
          <div key={gi} className="nav-group">
            {group.label && !collapsed && (
              <div className="group-label">{group.label}</div>
            )}
            {group.items.map(({ icon: Icon, label, active, badge }) => (
              <button
                key={label}
                className={`sidebar-item ${active ? 'active' : ''}`}
                title={collapsed ? label : ''}
              >
                <span className="sidebar-icon">
                  <Icon size={16} />
                </span>
                {!collapsed && <span className="sidebar-label">{label}</span>}
                {!collapsed && badge && (
                  <span className="sidebar-badge">{badge}</span>
                )}
                {!collapsed && active && (
                  <ChevronRight size={12} className="sidebar-chevron" />
                )}
              </button>
            ))}
          </div>
        ))}
      </div>
      <button
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? 'Expandir' : 'Colapsar'}
      >
        <ChevronRight
          size={14}
          style={{ transform: collapsed ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.2s' }}
        />
      </button>
    </aside>
  );
}
