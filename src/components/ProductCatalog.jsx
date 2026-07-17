import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { INITIAL_CATEGORIES } from '../data/initialProducts';

export default function ProductCatalog({ products, onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (product.sku && product.sku.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="catalog-drawer">
      <div className="catalog-header">
        <div style={{ position: 'relative', width: '220px' }}>
          <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="input-field"
            placeholder="Search items / SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '2rem', fontSize: '0.8rem' }}
          />
        </div>

        <div className="category-pills">
          {INITIAL_CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map(prod => (
          <div
            key={prod.id}
            className="product-card"
            onClick={() => onAddToCart(prod)}
          >
            <div>
              <div className="prod-title">{prod.name}</div>
              <div className="prod-sizes">
                Sizes: {prod.sizes ? prod.sizes.join(', ') : 'Free Size'}
              </div>
            </div>
            
            <div className="prod-meta">
              <div className="prod-price">₹{prod.price}</div>
              <button
                className="btn-icon"
                style={{ width: '28px', height: '28px', padding: 0 }}
                title="Add to cart"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div style={{
            gridColumn: '1 / -1',
            textAlign: 'center',
            padding: '2rem',
            color: 'var(--text-muted)',
            fontSize: '0.85rem'
          }}>
            No matching clothing items found.
          </div>
        )}
      </div>
    </div>
  );
}
