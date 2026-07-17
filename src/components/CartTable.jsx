import React, { useState } from 'react';
import { Trash2, Plus, Minus, Tag, User, Phone, ShoppingCart } from 'lucide-react';
import { STANDARD_SIZES, BOTTOM_SIZES } from '../data/initialProducts';

export default function CartTable({
  cartItems,
  updateItemQuantity,
  updateItemSize,
  updateItemDiscount,
  removeItem,
  clearCart,
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  onAddCustomItem
}) {
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [customSize, setCustomSize] = useState('M');
  const [customCategory, setCustomCategory] = useState('T-Shirts');

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!customName || !customPrice) return;
    onAddCustomItem({
      name: customName,
      price: parseFloat(customPrice),
      size: customSize,
      category: customCategory
    });
    setCustomName('');
    setCustomPrice('');
    setShowCustomForm(false);
  };

  const allSizes = [...STANDARD_SIZES, ...BOTTOM_SIZES];

  return (
    <div className="pos-workspace">
      {/* Customer Info Bar */}
      <div className="cart-header-actions">
        <div className="customer-inputs">
          <div style={{ position: 'relative', flex: 1 }}>
            <input
              type="text"
              className="input-field"
              placeholder="Customer Name (Optional)"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>
          <div style={{ position: 'relative', flex: 1 }}>
            <input
              type="text"
              className="input-field"
              placeholder="Customer Phone (Optional)"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className="btn-secondary"
            onClick={() => setShowCustomForm(!showCustomForm)}
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
          >
            + Quick Custom Item
          </button>

          {cartItems.length > 0 && (
            <button
              className="btn-secondary"
              onClick={clearCart}
              style={{ color: 'var(--danger)', borderColor: 'var(--danger)', fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            >
              Clear Cart
            </button>
          )}
        </div>
      </div>

      {/* Quick Custom Item Add Box */}
      {showCustomForm && (
        <form onSubmit={handleAddCustom} style={{
          background: 'var(--bg-secondary)',
          padding: '0.75rem 1.25rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <input
            type="text"
            className="input-field"
            placeholder="Item Name (e.g., Silk Scarf)"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            style={{ flex: 2, minWidth: '160px' }}
            required
          />
          <input
            type="number"
            className="input-field"
            placeholder="Price ₹"
            value={customPrice}
            onChange={(e) => setCustomPrice(e.target.value)}
            style={{ width: '100px' }}
            required
          />
          <select
            className="input-field"
            value={customSize}
            onChange={(e) => setCustomSize(e.target.value)}
            style={{ width: '100px' }}
          >
            {allSizes.map(s => (
              <option key={s} value={s}>Size: {s}</option>
            ))}
          </select>
          <button type="submit" className="btn-primary" style={{ fontSize: '0.85rem' }}>
            Add Item
          </button>
        </form>
      )}

      {/* Cart Items Table */}
      <div className="cart-table-container">
        {cartItems.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: 'var(--text-muted)',
            padding: '2rem'
          }}>
            <ShoppingCart size={48} style={{ marginBottom: '1rem', opacity: 0.4 }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--text-secondary)' }}>
              Cart is Empty
            </h3>
            <p style={{ fontSize: '0.85rem' }}>
              Select clothing items from the product catalog below or add a custom item.
            </p>
          </div>
        ) : (
          <table className="cart-table">
            <thead>
              <tr>
                <th style={{ width: '35%' }}>Item Description</th>
                <th style={{ width: '15%' }}>Size</th>
                <th style={{ width: '15%' }}>Qty</th>
                <th style={{ width: '15%' }}>Rate (₹)</th>
                <th style={{ width: '15%' }}>Total (₹)</th>
                <th style={{ width: '5%' }}></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => {
                const availableSizes = item.availableSizes || allSizes;
                const lineTotal = item.price * item.quantity;

                return (
                  <tr key={`${item.id}-${item.selectedSize}-${index}`}>
                    <td>
                      <div className="item-name-cell">
                        <span className="item-title">{item.name}</span>
                        {item.sku && <span className="item-sku">SKU: {item.sku}</span>}
                      </div>
                    </td>
                    <td>
                      <select
                        className="size-select-pill"
                        value={item.selectedSize || 'M'}
                        onChange={(e) => updateItemSize(index, e.target.value)}
                      >
                        {availableSizes.map(size => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className="qty-control">
                        <button
                          className="qty-btn"
                          onClick={() => updateItemQuantity(index, item.quantity - 1)}
                        >
                          <Minus size={12} />
                        </button>
                        <input
                          type="number"
                          className="qty-input"
                          value={item.quantity}
                          min="1"
                          onChange={(e) => updateItemQuantity(index, parseInt(e.target.value) || 1)}
                        />
                        <button
                          className="qty-btn"
                          onClick={() => updateItemQuantity(index, item.quantity + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </td>
                    <td>
                      <input
                        type="number"
                        className="input-field"
                        value={item.price}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value) || 0;
                          item.price = val;
                          updateItemQuantity(index, item.quantity); // trigger state update
                        }}
                        style={{ width: '85px', padding: '0.25rem 0.4rem' }}
                      />
                    </td>
                    <td style={{ fontWeight: '700', color: 'var(--text-primary)' }}>
                      ₹{lineTotal.toLocaleString('en-IN')}
                    </td>
                    <td>
                      <button
                        onClick={() => removeItem(index)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer'
                        }}
                        title="Remove Item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
