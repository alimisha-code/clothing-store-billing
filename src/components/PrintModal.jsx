import React, { useState } from 'react';
import { Printer, X, FileText, Smartphone } from 'lucide-react';
import ThermalReceipt from './ThermalReceipt';
import A4Invoice from './A4Invoice';

export default function PrintModal({ transaction, shopSettings, onClose }) {
  const [printMode, setPrintMode] = useState('thermal'); // 'thermal' or 'a4'

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: printMode === 'a4' ? '850px' : '450px' }}>
        <div className="modal-header no-print">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Bill Receipt Created</h3>
            <div className="nav-tabs" style={{ padding: '2px' }}>
              <button
                className={`tab-btn ${printMode === 'thermal' ? 'active' : ''}`}
                onClick={() => setPrintMode('thermal')}
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
              >
                <Smartphone size={14} /> Thermal 80mm
              </button>
              <button
                className={`tab-btn ${printMode === 'a4' ? 'active' : ''}`}
                onClick={() => setPrintMode('a4')}
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
              >
                <FileText size={14} /> Standard A4
              </button>
            </div>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ background: '#334155', padding: '1.5rem', overflowY: 'auto' }}>
          {printMode === 'thermal' ? (
            <ThermalReceipt transaction={transaction} shopSettings={shopSettings} />
          ) : (
            <A4Invoice transaction={transaction} shopSettings={shopSettings} />
          )}
        </div>

        <div className="modal-footer no-print">
          <button className="btn-secondary" onClick={onClose}>
            Done / Close
          </button>
          <button className="btn-primary" onClick={handlePrint} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Printer size={18} />
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
