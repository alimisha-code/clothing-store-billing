import React, { useState } from 'react';
import { X, Save, Store, ShieldAlert, Percent, Phone, MapPin, Hash } from 'lucide-react';

export default function SettingsModal({ settings, onSave, onClose }) {
  const [formData, setFormData] = useState({ ...settings });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Store size={20} color="var(--accent-primary)" />
            Store & Receipt Settings
          </h3>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Store Details */}
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--accent-primary)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
              Receipt Header Details
            </h4>

            <div className="form-group">
              <label className="form-label">Shop Name</label>
              <input
                type="text"
                className="input-field"
                value={formData.shopName || ''}
                onChange={(e) => handleChange('shopName', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tagline / Subtitle</label>
              <input
                type="text"
                className="input-field"
                value={formData.tagline || ''}
                onChange={(e) => handleChange('tagline', e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Phone Number(s)</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.phone || ''}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">GSTIN (GST Number)</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.gstin || ''}
                  onChange={(e) => handleChange('gstin', e.target.value)}
                  placeholder="27AAAAA0000A1Z5"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Store Address</label>
              <textarea
                className="input-field"
                rows="2"
                value={formData.address || ''}
                onChange={(e) => handleChange('address', e.target.value)}
              ></textarea>
            </div>

            {/* Tax Settings */}
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--accent-primary)', margin: '1.25rem 0 0.75rem 0', letterSpacing: '0.05em' }}>
              Tax Configuration
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Default GST Tax Rate (%)</label>
                <input
                  type="number"
                  className="input-field"
                  value={formData.taxRate ?? 5}
                  onChange={(e) => handleChange('taxRate', parseFloat(e.target.value) || 0)}
                  min="0"
                  max="28"
                  step="0.5"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Enable GST on Receipts</label>
                <select
                  className="input-field"
                  value={formData.isGstEnabled ? 'yes' : 'no'}
                  onChange={(e) => handleChange('isGstEnabled', e.target.value === 'yes')}
                >
                  <option value="yes">Yes (Calculate CGST + SGST)</option>
                  <option value="no">No (Inclusive / Tax Exempt)</option>
                </select>
              </div>
            </div>

            {/* Receipt Footer Policy */}
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--accent-primary)', margin: '1.25rem 0 0.75rem 0', letterSpacing: '0.05em' }}>
              Receipt Footer & Policy
            </h4>

            <div className="form-group">
              <label className="form-label">Exchange / Return Policy Notice</label>
              <textarea
                className="input-field"
                rows="3"
                value={formData.exchangePolicy || ''}
                onChange={(e) => handleChange('exchangePolicy', e.target.value)}
                placeholder="e.g., No Return / Exchange after 7 days"
              ></textarea>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                This text will print at the bottom of every thermal slip and A4 bill.
              </span>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Save size={16} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
