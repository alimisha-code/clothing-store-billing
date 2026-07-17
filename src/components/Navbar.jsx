import React from 'react';
import { ShoppingBag, History, Settings, Sun, Moon, Package, Store, LogOut, UserCheck } from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenProductMaster,
  shopSettings,
  theme,
  toggleTheme,
  currentUser,
  onLogout
}) {
  return (
    <nav className="navbar no-print">
      <div className="brand-section">
        <div className="brand-icon">
          <Store size={22} />
        </div>
        <div className="brand-info">
          <h1>{shopSettings.shopName || 'CLOTHING STORE POS'}</h1>
          <p>
            {shopSettings.phone ? `Ph: ${shopSettings.phone.split('/')[0]}` : ''} 
            {shopSettings.gstin ? ` | GSTIN: ${shopSettings.gstin}` : ''}
          </p>
        </div>
      </div>

      <div className="nav-controls">
        <div className="nav-tabs">
          <button
            className={`tab-btn ${activeTab === 'pos' ? 'active' : ''}`}
            onClick={() => setActiveTab('pos')}
          >
            <ShoppingBag size={18} />
            New Bill (POS)
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <History size={18} />
            Sales Ledger
          </button>
        </div>

        <button 
          className="btn-icon" 
          onClick={onOpenProductMaster}
          title="Master SKU Item Catalog (Add / Edit SKUs)"
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
        >
          <Package size={18} />
          <span>SKU Master</span>
        </button>

        <button 
          className="btn-icon" 
          onClick={onOpenSettings}
          title="Store Settings (Header, GSTIN, Exchange Policy)"
        >
          <Settings size={18} />
        </button>

        <button 
          className="btn-icon" 
          onClick={toggleTheme}
          title="Toggle Dark / Light Mode"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User Badge & Logout */}
        {currentUser && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginLeft: '0.5rem',
            paddingLeft: '0.75rem',
            borderLeft: '1px solid var(--border-color)'
          }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                {currentUser.name}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                {currentUser.role}
              </div>
            </div>

            <button
              className="btn-icon"
              onClick={onLogout}
              title="Logout from POS"
              style={{ color: 'var(--danger)', borderColor: 'var(--border-color)' }}
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
