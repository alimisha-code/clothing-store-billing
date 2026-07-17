import React, { useState } from 'react';
import { X, Plus, Edit, Trash2, Save, Search, Package } from 'lucide-react';
import { INITIAL_CATEGORIES, STANDARD_SIZES, BOTTOM_SIZES } from '../data/initialProducts';

export default function ProductMasterModal({ products, onSaveProducts, onClose }) {
  const [productList, setProductList] = useState([...products]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState(null); // null or product object
  const [isFormOpen, setIsFormOpen] = useState(false);

  const allAvailableSizes = [...STANDARD_SIZES, ...BOTTOM_SIZES];

  const emptyForm = {
    id: '',
    sku: '',
    name: '',
    category: 'T-Shirts',
    price: '',
    mrp: '',
    stock: 50,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M'
  };

  const [formData, setFormData] = useState(emptyForm);

  const handleOpenAdd = () => {
    setFormData({
      ...emptyForm,
      id: `prod_${Date.now()}`,
      sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`
    });
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (prod) => {
    setFormData({
      ...prod,
      sizes: prod.sizes || ['M']
    });
    setEditingProduct(prod);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this SKU from master items?')) {
      const updated = productList.filter(p => p.id !== id);
      setProductList(updated);
      onSaveProducts(updated);
    }
  };

  const handleToggleSize = (size) => {
    setFormData(prev => {
      const currentSizes = prev.sizes || [];
      if (currentSizes.includes(size)) {
        return { ...prev, sizes: currentSizes.filter(s => s !== size) };
      } else {
        return { ...prev, sizes: [...currentSizes, size] };
      }
    });
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    let updated;
    if (editingProduct) {
      updated = productList.map(p => p.id === editingProduct.id ? { ...formData, price: parseFloat(formData.price), mrp: parseFloat(formData.mrp) || parseFloat(formData.price) } : p);
    } else {
      updated = [
        {
          ...formData,
          price: parseFloat(formData.price),
          mrp: parseFloat(formData.mrp) || parseFloat(formData.price)
        },
        ...productList
      ];
    }

    setProductList(updated);
    onSaveProducts(updated);
    setIsFormOpen(false);
  };

  const filteredProducts = productList.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase())) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '850px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Package size={22} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Master Item & SKU Catalog</h3>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '1.25rem' }}>
          {/* Action Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '1rem' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: '320px' }}>
              <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="input-field"
                placeholder="Search SKU code, name, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '2.2rem' }}
              />
            </div>

            <button className="btn-primary" onClick={handleOpenAdd} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Plus size={16} />
              Add New SKU Item
            </button>
          </div>

          {/* Add / Edit Form Drawer */}
          {isFormOpen && (
            <form onSubmit={handleSubmitForm} style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--accent-primary)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              marginBottom: '1.25rem'
            }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                {editingProduct ? `Edit SKU (${editingProduct.sku})` : 'Create New SKU Item'}
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <label className="form-label">SKU Code</label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    placeholder="e.g., TS-101"
                    required
                  />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Item Name</label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Men's Classic Polo T-Shirt"
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <label className="form-label">Category</label>
                  <select
                    className="input-field"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {INITIAL_CATEGORIES.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Selling Price (₹)</label>
                  <input
                    type="number"
                    className="input-field"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="699"
                    required
                  />
                </div>

                <div>
                  <label className="form-label">MRP (₹)</label>
                  <input
                    type="number"
                    className="input-field"
                    value={formData.mrp}
                    onChange={(e) => setFormData({ ...formData, mrp: e.target.value })}
                    placeholder="999"
                  />
                </div>

                <div>
                  <label className="form-label">Initial Stock</label>
                  <input
                    type="number"
                    className="input-field"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              {/* Sizes Checkbox Pills */}
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label">Available Sizes</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {allAvailableSizes.map(size => {
                    const isSelected = (formData.sizes || []).includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        className={`cat-pill ${isSelected ? 'active' : ''}`}
                        onClick={() => handleToggleSize(size)}
                        style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsFormOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Save size={16} />
                  {editingProduct ? 'Save SKU Changes' : 'Add to Catalog'}
                </button>
              </div>
            </form>
          )}

          {/* Master SKU List Table */}
          <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>SKU Code</th>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Price (₹)</th>
                  <th>MRP (₹)</th>
                  <th>Sizes</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(prod => (
                  <tr key={prod.id}>
                    <td style={{ fontWeight: '700', color: 'var(--accent-primary)' }}>{prod.sku || 'N/A'}</td>
                    <td style={{ fontWeight: '600' }}>{prod.name}</td>
                    <td>{prod.category}</td>
                    <td style={{ fontWeight: '700' }}>₹{prod.price}</td>
                    <td style={{ textDecoration: prod.mrp > prod.price ? 'line-through' : 'none', color: 'var(--text-muted)' }}>
                      ₹{prod.mrp || prod.price}
                    </td>
                    <td>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {prod.sizes ? prod.sizes.join(', ') : 'Free Size'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        className="btn-secondary"
                        onClick={() => handleOpenEdit(prod)}
                        style={{ padding: '0.3rem 0.5rem', marginRight: '0.4rem' }}
                        title="Edit SKU"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(prod.id)}
                        style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}
                        title="Delete SKU"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                      No SKU items found in master catalog.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Close Master Manager
          </button>
        </div>
      </div>
    </div>
  );
}
