import React from 'react';
import { formatCurrency, formatDateTime } from '../utils/formatters';

export default function ThermalReceipt({ transaction, shopSettings }) {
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
    <div className="printable-area receipt-preview-paper">
      {/* Header Section */}
      <div className="receipt-header">
        <div className="receipt-shop-name">{shopSettings.shopName || 'CLOTHING STORE'}</div>
        {shopSettings.tagline && <div style={{ fontSize: '0.7rem', fontStyle: 'italic', marginBottom: '4px' }}>{shopSettings.tagline}</div>}
        <div className="receipt-meta">
          {shopSettings.address && <div>{shopSettings.address}</div>}
          {shopSettings.phone && <div><strong>Ph:</strong> {shopSettings.phone}</div>}
          {shopSettings.gstin && <div><strong>GSTIN:</strong> {shopSettings.gstin}</div>}
        </div>
      </div>

      {/* Invoice Info */}
      <div className="receipt-meta" style={{ marginBottom: '8px', borderBottom: '1px dashed #000', paddingBottom: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span><strong>Bill No:</strong> {invoiceNumber}</span>
          <span>{formatDateTime(date)}</span>
        </div>
        {customerName && (
          <div><strong>Customer:</strong> {customerName} {customerPhone ? `(${customerPhone})` : ''}</div>
        )}
        <div><strong>Pay Mode:</strong> {paymentMode}</div>
      </div>

      {/* Item Rows Table */}
      <table className="receipt-table">
        <thead>
          <tr>
            <th style={{ width: '45%' }}>Item Name</th>
            <th style={{ width: '15%' }}>Size</th>
            <th style={{ width: '10%' }} className="num">Qty</th>
            <th style={{ width: '15%' }} className="num">Price</th>
            <th style={{ width: '15%' }} className="num">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => {
            const lineTotal = item.price * item.quantity;
            return (
              <tr key={idx}>
                <td>{item.name}</td>
                <td><strong>{item.selectedSize || 'M'}</strong></td>
                <td className="num">{item.quantity}</td>
                <td className="num">{item.price}</td>
                <td className="num">{lineTotal}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="receipt-divider"></div>

      {/* Calculations Summary */}
      <div className="receipt-meta">
        <div className="receipt-total-row">
          <span>Subtotal:</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>

        {discountAmount > 0 && (
          <div className="receipt-total-row">
            <span>Discount:</span>
            <span>- {formatCurrency(discountAmount)}</span>
          </div>
        )}

        {isGstEnabled && taxAmount > 0 && (
          <>
            <div className="receipt-total-row">
              <span>CGST ({halfTaxRate}%):</span>
              <span>{formatCurrency(halfTaxAmount)}</span>
            </div>
            <div className="receipt-total-row">
              <span>SGST ({halfTaxRate}%):</span>
              <span>{formatCurrency(halfTaxAmount)}</span>
            </div>
          </>
        )}

        {roundOff !== 0 && (
          <div className="receipt-total-row">
            <span>Round Off:</span>
            <span>{roundOff > 0 ? `+${roundOff.toFixed(2)}` : roundOff.toFixed(2)}</span>
          </div>
        )}

        <div className="receipt-total-row grand">
          <span>NET PAYABLE:</span>
          <span>{formatCurrency(grandTotal)}</span>
        </div>
      </div>

      {/* Footer & Exchange Policy */}
      <div className="receipt-footer-policy">
        <div style={{ textTransform: 'uppercase', marginBottom: '4px', textDecoration: 'underline' }}>
          *** EXCHANGE POLICY ***
        </div>
        <div>
          {shopSettings.exchangePolicy || 'No Return / Exchange'}
        </div>
        <div style={{ marginTop: '8px', fontSize: '0.65rem' }}>
          Thank you for shopping with us! Visit again.
        </div>
      </div>
    </div>
  );
}
