import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CartTable from './components/CartTable';
import ProductCatalog from './components/ProductCatalog';
import PrintModal from './components/PrintModal';
import SettingsModal from './components/SettingsModal';
import ProductMasterModal from './components/ProductMasterModal';
import SalesHistory from './components/SalesHistory';
import LoginScreen from './components/LoginScreen';
import {
  getShopSettings,
  saveShopSettings,
  getProducts,
  saveProducts,
  getSalesTransactions,
  saveTransaction,
  deleteTransaction,
  getNextBillNumber
} from './utils/storage';
import { generateInvoiceNumber, formatCurrency } from './utils/formatters';
import { ShoppingBag, CreditCard, Receipt, CheckCircle, Percent, Plus } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('pos');
  const [shopSettings, setShopSettings] = useState(getShopSettings);
  const [products, setProducts] = useState(getProducts);
  const [transactions, setTransactions] = useState(getSalesTransactions);
  const [theme, setTheme] = useState('dark');

  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('cs_logged_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Cart State
  const [cartItems, setCartItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [discountType, setDiscountType] = useState('amount'); // 'amount' or 'percent'
  const [discountValue, setDiscountValue] = useState(0);
  const [paymentMode, setPaymentMode] = useState('Cash');

  // Modal States
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProductMasterOpen, setIsProductMasterOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState(null);

  // Apply theme attribute to body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
    sessionStorage.setItem('cs_logged_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('cs_logged_user');
  };

  // Add Product to Cart
  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const defaultSize = product.defaultSize || (product.sizes ? product.sizes[0] : 'M');
      const existingIdx = prev.findIndex(
        item => item.id === product.id && item.selectedSize === defaultSize
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [
        ...prev,
        {
          id: product.id || `custom_${Date.now()}`,
          name: product.name,
          sku: product.sku || '',
          category: product.category || 'Apparel',
          price: product.price,
          quantity: 1,
          selectedSize: defaultSize,
          availableSizes: product.sizes || ['XS', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36']
        }
      ];
    });
  };

  // Add Custom Ad-Hoc Item to Cart
  const handleAddCustomItem = (customItem) => {
    setCartItems(prev => [
      ...prev,
      {
        id: `custom_${Date.now()}`,
        name: customItem.name,
        sku: 'ADHOC',
        category: customItem.category || 'General',
        price: customItem.price,
        quantity: 1,
        selectedSize: customItem.size || 'M',
        availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', 'Free Size']
      }
    ]);
  };

  const updateItemQuantity = (index, newQty) => {
    if (newQty < 1) return;
    setCartItems(prev => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const updateItemSize = (index, newSize) => {
    setCartItems(prev => {
      const updated = [...prev];
      updated[index].selectedSize = newSize;
      return updated;
    });
  };

  const removeItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCartItems([]);
    setCustomerName('');
    setCustomerPhone('');
    setDiscountValue(0);
  };

  // Save Master Product List
  const handleSaveProducts = (updatedProducts) => {
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
  };

  // Calculate Cart Totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  let discountAmount = 0;
  if (discountType === 'percent') {
    discountAmount = (subtotal * (parseFloat(discountValue) || 0)) / 100;
  } else {
    discountAmount = parseFloat(discountValue) || 0;
  }
  if (discountAmount > subtotal) discountAmount = subtotal;

  const taxableAmount = subtotal - discountAmount;
  const taxRate = shopSettings.isGstEnabled ? (shopSettings.taxRate || 5) : 0;
  const taxAmount = (taxableAmount * taxRate) / 100;

  const unroundedTotal = taxableAmount + taxAmount;
  const grandTotal = Math.round(unroundedTotal);
  const roundOff = grandTotal - unroundedTotal;

  // Save Bill & Open Print Modal
  const handleFinalizeBill = () => {
    if (cartItems.length === 0) return;

    const nextSeq = getNextBillNumber();
    const invoiceNumber = generateInvoiceNumber(nextSeq);

    const transaction = {
      id: `tx_${Date.now()}`,
      invoiceNumber,
      date: new Date().toISOString(),
      customerName,
      customerPhone,
      items: [...cartItems],
      subtotal,
      discountAmount,
      taxRate,
      taxAmount,
      roundOff,
      grandTotal,
      paymentMode,
      billerName: currentUser?.name || 'Cashier',
      headerInfo: {
        shopName: shopSettings.shopName,
        phone: shopSettings.phone,
        gstin: shopSettings.gstin,
        address: shopSettings.address
      },
      exchangePolicy: shopSettings.exchangePolicy
    };

    saveTransaction(transaction);
    setTransactions(getSalesTransactions());
    setCurrentTransaction(transaction);
    setIsPrintModalOpen(true);
    clearCart();
  };

  const handleDeleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction record?')) {
      deleteTransaction(id);
      setTransactions(getSalesTransactions());
    }
  };

  const handleSaveSettings = (newSettings) => {
    setShopSettings(newSettings);
    saveShopSettings(newSettings);
  };

  // Render Login Screen if not authenticated
  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} shopSettings={shopSettings} />;
  }

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenProductMaster={() => setIsProductMasterOpen(true)}
        shopSettings={shopSettings}
        theme={theme}
        toggleTheme={toggleTheme}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {activeTab === 'pos' ? (
        <div className="main-content">
          <div className="pos-layout">
            {/* Left Area: Cart Table + Product Catalog */}
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
              <CartTable
                cartItems={cartItems}
                updateItemQuantity={updateItemQuantity}
                updateItemSize={updateItemSize}
                removeItem={removeItem}
                clearCart={clearCart}
                customerName={customerName}
                setCustomerName={setCustomerName}
                customerPhone={customerPhone}
                setCustomerPhone={setCustomerPhone}
                onAddCustomItem={handleAddCustomItem}
              />

              <ProductCatalog
                products={products}
                onAddToCart={handleAddToCart}
              />
            </div>

            {/* Right Sidebar: Billing Checkout Summary */}
            <div className="checkout-sidebar no-print">
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Receipt size={20} color="var(--accent-primary)" />
                  Bill Order Summary
                </h3>

                <div className="summary-card">
                  <div className="summary-row">
                    <span>Items Total ({cartItems.reduce((s, i) => s + i.quantity, 0)} pcs):</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  {/* Cart Discount */}
                  <div className="summary-row" style={{ alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span>Discount:</span>
                      <button
                        onClick={() => setDiscountType(prev => prev === 'amount' ? 'percent' : 'amount')}
                        style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '4px', color: 'var(--accent-primary)', padding: '1px 5px', fontSize: '0.7rem', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        {discountType === 'amount' ? '₹ Flat' : '% Off'}
                      </button>
                    </div>
                    <input
                      type="number"
                      className="input-field"
                      value={discountValue || ''}
                      placeholder="0"
                      onChange={(e) => setDiscountValue(parseFloat(e.target.value) || 0)}
                      style={{ width: '80px', textAlign: 'right', padding: '0.25rem 0.4rem' }}
                    />
                  </div>

                  {/* GST Tax Calculation */}
                  {shopSettings.isGstEnabled && (
                    <div className="summary-row">
                      <span>GST ({shopSettings.taxRate || 5}%):</span>
                      <span>₹{taxAmount.toFixed(2)}</span>
                    </div>
                  )}

                  {roundOff !== 0 && (
                    <div className="summary-row" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <span>Round Off:</span>
                      <span>{roundOff > 0 ? `+₹${roundOff.toFixed(2)}` : `-₹${Math.abs(roundOff).toFixed(2)}`}</span>
                    </div>
                  )}

                  <div className="summary-row grand-total">
                    <span>NET PAYABLE</span>
                    <span className="amount-highlight">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Payment Mode Selector */}
                <div className="payment-modes">
                  <div className="payment-title">Select Payment Mode</div>
                  <div className="mode-grid">
                    {['Cash', 'UPI', 'Card', 'Credit'].map(mode => (
                      <button
                        key={mode}
                        className={`mode-btn ${paymentMode === mode ? 'active' : ''}`}
                        onClick={() => setPaymentMode(mode)}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Checkout & Print Button */}
              <button
                className="checkout-btn"
                onClick={handleFinalizeBill}
                disabled={cartItems.length === 0}
                style={{ opacity: cartItems.length === 0 ? 0.5 : 1, cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer' }}
              >
                <CheckCircle size={22} />
                Checkout & Print Bill
              </button>
            </div>
          </div>
        </div>
      ) : (
        <SalesHistory
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
          onReprint={(tx) => {
            setCurrentTransaction(tx);
            setIsPrintModalOpen(true);
          }}
        />
      )}

      {/* Modals */}
      {isProductMasterOpen && (
        <ProductMasterModal
          products={products}
          onSaveProducts={handleSaveProducts}
          onClose={() => setIsProductMasterOpen(false)}
        />
      )}

      {isSettingsOpen && (
        <SettingsModal
          settings={shopSettings}
          onSave={handleSaveSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {isPrintModalOpen && currentTransaction && (
        <PrintModal
          transaction={currentTransaction}
          shopSettings={shopSettings}
          onClose={() => setIsPrintModalOpen(false)}
        />
      )}
    </div>
  );
}
