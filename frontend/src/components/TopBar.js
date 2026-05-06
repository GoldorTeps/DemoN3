import React, { useState } from 'react';
import {
  Search, Grid, Bell, HelpCircle, MessageSquare,
  Settings, ChevronDown, User
} from 'lucide-react';
import './TopBar.css';

const NAV_ITEMS = ['Inicio', 'Leads', 'Cuentas', 'Contactos', 'Oportunidades', 'Informes', 'Paneles'];

export default function TopBar() {
  const [activeNav, setActiveNav] = useState('Cuentas');

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="sf-logo">
          <svg viewBox="0 0 52 36" fill="none" xmlns="http://www.w3.org/2000/svg" width="46" height="32">
            <defs>
              <mask id="bite">
                <rect width="52" height="36" fill="white"/>
                <circle cx="40" cy="30" r="9" fill="black"/>
              </mask>
            </defs>
            <path
              d="M20 4C21.8 1.6 24.6 0 27.8 0C31.6 0 34.9 2.2 36.5 5.4C37.9 4.8 39.4 4.4 41 4.4C46.5 4.4 51 8.9 51 14.4C51 19.9 46.5 24.4 41 24.4C40.3 24.4 39.6 24.3 39 24.2C37.7 26.5 35.2 28 32.4 28C31.2 28 30.1 27.7 29.1 27.2C27.7 30.1 24.8 32 21.4 32C18.4 32 15.7 30.5 14 28.2C13.1 28.4 12.2 28.5 11.2 28.5C5.4 28.5 0.7 23.7 0.7 17.8C0.7 13.5 3.2 9.8 6.8 8C6.5 7.1 6.3 6.2 6.3 5.2C6.3 1.4 9.4-1.4 13.2-1.4C16.3-1.4 19 0.4 20 4Z"
              fill="#00A1E0"
              transform="translate(0,2)"
              mask="url(#bite)"
            />
          </svg>
          <span className="sf-logo-text">Salesforcs</span>
        </div>

        <nav className="topbar-nav">
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              className={`nav-item ${activeNav === item ? 'active' : ''}`}
              onClick={() => setActiveNav(item)}
            >
              {item}
            </button>
          ))}
          <button className="nav-item nav-more">
            Más <ChevronDown size={12} />
          </button>
        </nav>
      </div>

      <div className="topbar-right">
        <div className="search-bar">
          <Search size={14} className="search-icon" />
          <input placeholder="Buscar en Salesforcs" />
        </div>
        <button className="icon-btn"><Grid size={16} /></button>
        <button className="icon-btn notif">
          <Bell size={16} />
          <span className="notif-dot" />
        </button>
        <button className="icon-btn"><MessageSquare size={16} /></button>
        <button className="icon-btn"><HelpCircle size={16} /></button>
        <button className="icon-btn"><Settings size={16} /></button>
        <button className="avatar-btn">
          <User size={15} />
          <ChevronDown size={11} />
        </button>
      </div>
    </header>
  );
}
