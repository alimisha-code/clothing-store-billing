import React from 'react';
import { formatCurrency, formatDateTime } from '../utils/formatters';

export default function A4Invoice({ transaction, shopSettings }) {
  if (!transaction) return null;

  const {
    invoiceNumber,
    date,
    customerName,
    customerPhone,
    items = [],
    subtotal = 0,
    discountAmount = 0,
    taxRate = 5,
    taxAmount = 0,
    roundOff = 0,
    grandTotal = 0,
    paymentMode = 'Cash'
  } = transaction;

  const isGstEnabled = shopSettings?.isGstEnabled ?? true;
  const halfTaxRate = (taxRate / 2).toFixed(1);
  const halfTaxAmount = (taxAmount / 2).toFixed(2);

  return (
    <div className="printable-area" style={{
      background: '#ffffff',
      color: '#0f172a',
      padding: '2rem',
      maxWidth: '800px',
      margin: '0 auto',
      boxShadow: '0 0 20px rgba(0,0,0,0.1)',
      borderRadius: '8px',
      fontFamily: 'sans-serif'
    }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #e2e8f0', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#4f46e5', margin: 0 }}>
            {shopSettings.shopName || 'CLOTHING STORE'}
          </h2>
          {shopSettings.tagline && <p style={{ color: '#64748b', margin: '2px 0 8px 0', fontSize: '0.9rem' }}>{shopSettings.tagline}</p>}
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#334155' }}>{shopSettings.address}</p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#334155' }}>Phone: {shopSettings.phone}</p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#334155' }}><strong>GSTIN:</strong> {shopSettings.gstin}</p>
        </div>

        <div style={{ textAlign: 'right' }}>
          <h3 style={{ fontSize: '1.5rem', color: '#1e293b', margin: '0 0 0.5rem 0' }}>TAX INVOICE</h3>
          <p style={{ margin: 0, fontSize: '0.9rem' }}><strong>Invoice No:</strong> {invoiceNumber}</p>
          <p style={{ margin: 0, fontSize: '0.9rem' }}><strong>Date:</strong> {formatDateTime(date)}</p>
          <p style={{ margin: 0, fontSize: '0.9rem' }}><strong>Payment:</strong> {paymentMode}</p>
        </div>
      </div>

      {/* Bill To Customer */}
      <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '6px', marginBottom: '1.5rem' }}>
        <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: '700' }}>Customer Details</p>
        <p style={{ margin: '4px 0 0 0', fontWeight: '600', fontSize: '1rem' }}>{customerName || 'Walk-in Customer'}</p>
        {customerPhone && <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569' }}>Phone: {customerPhone}</p>}
      </div>

      {/* Items Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
        <thead>
          <tr style={{ background: '#4f46e5', color: '#ffffff', textAlign: 'left' }}>
            <th style={{ padding: '0.75rem 1rem', borderRadius: '4px 0 0 0' }}>#</th>
            <th style={{ padding: '0.75rem 1rem' }}>Item & Description</th>
            <th style={{ padding: '0.75rem 1rem' }}>Size</th>
            <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Qty</th>
            <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Rate (₹)</th>
            <th style={{ padding: '0.75rem 1rem', textAlign: 'right', borderRadius: '0 4px 0 0' }}>Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '0.75rem 1rem', color: '#64748b' }}>{idx + 1}</td>
              <td style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>{item.name}</td>
              <td style={{ padding: '0.75rem 1rem' }}>
                <span style={{ background: '#e0e7ff', color: '#3730a3', padding: '2px 8px', borderRadius: '4px', fontWeight: '700', fontSize: '0.8rem' }}>
                  {item.selectedSize || 'M'}
                </span>
              </td>
              <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>{item.quantity}</td>
              <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>{item.price}</td>
              <td style={{ padding: '0.75rem 1rem', textAlign: 'right', fontWeight: '600' }}>{(item.price * item.quantity).toLocaleString('en-IN')}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ maxWidth: '380px' }}>
          <div style={{ background: '#fffbe6', border: '1px solid #ffe58f', padding: '0.75rem', borderRadius: '6px', fontSize: '0.8rem' }}>
            <strong style={{ color: '#d48806', display: 'block', marginBottom: '4px' }}>TERMS & EXCHANGE POLICY:</strong>
            {shopSettings.exchangePolicy || 'No Return / Exchange'}
          </div>
        </div>

        <div style={{ width: '260px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', color: '#475569' }}>
            <span>Subtotal:</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          {discountAmount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', color: '#ef4444' }}>
              <span>Discount:</span>
              <span>- {formatCurrency(discountAmount)}</span>
            </div>
          )}
          {isGstEnabled && taxAmount > 0 && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', color: '#475569' }}>
                <span>CGST ({halfTaxRate}%):</span>
                <span>{formatCurrency(halfTaxAmount)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', color: '#475569' }}>
                <span>SGST ({halfTaxRate}%):</span>
                <span>{formatCurrency(halfTaxAmount)}</span>
              </div>
            </>
          )}
          {roundOff !== 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', color: '#475569' }}>
              <span>Round Off:</span>
              <span>{roundOff > 0 ? `+${roundOff.toFixed(2)}` : roundOff.toFixed(2)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderTop: '2px solid #0f172a', borderBottom: '2px solid #0f172a', marginTop: '0.5rem', fontWeight: '800', fontSize: '1.2rem', color: '#0f172a' }}>
            <span>TOTAL:</span>
            <span>{formatCurrency(grandTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
