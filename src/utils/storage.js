import { INITIAL_PRODUCTS } from '../data/initialProducts';

const SETTINGS_KEY = 'cs_shop_settings';
const TRANSACTIONS_KEY = 'cs_sales_transactions';
const PRODUCTS_KEY = 'cs_product_catalog';
const BILL_SEQ_KEY = 'cs_bill_sequence';

export const DEFAULT_SETTINGS = {
  shopName: 'TRENDZ CLOTHING & APPAREL',
  tagline: 'Premium Fashion & Designer Store',
  address: '104, Fashion Avenue, MG Road, Commercial Hub',
  city: 'Mumbai, Maharashtra - 400001',
  phone: '+91 98765 43210 / 022-24901122',
  gstin: '27AAAAA0000A1Z5',
  taxRate: 5, // 5% GST on Readymade Garments < 1000, customizable
  isGstEnabled: true,
  gstType: 'CGST_SGST', // CGST_SGST or IGST
  paymentUpiId: 'trendzclothing@upi',
  exchangePolicy: 'Goods once sold can be exchanged within 7 days with original price tag and bill receipt. No cash returns/refunds. No exchange on discounted or altered items.',
  invoicePrefix: 'CS-',
  thermalPaperWidth: '80mm', // '80mm' or '58mm'
  showLogoOnPrint: true,
  showQrOnPrint: true
};

/**
 * Get saved shop settings or defaults
 */
export const getShopSettings = () => {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
  } catch (e) {
    console.error('Failed to parse settings', e);
    return DEFAULT_SETTINGS;
  }
};

/**
 * Save shop settings
 */
export const saveShopSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch (e) {
    console.error('Failed to save settings', e);
    return false;
  }
};

/**
 * Get next sequential bill number
 */
export const getNextBillNumber = () => {
  try {
    const seqStr = localStorage.getItem(BILL_SEQ_KEY);
    const seq = seqStr ? parseInt(seqStr, 10) : 1001;
    return seq;
  } catch (e) {
    return 1001;
  }
};

/**
 * Increment and get bill number
 */
export const incrementBillNumber = () => {
  try {
    const current = getNextBillNumber();
    const next = current + 1;
    localStorage.setItem(BILL_SEQ_KEY, next.toString());
    return current;
  } catch (e) {
    return 1001;
  }
};

/**
 * Get all saved sales transactions
 */
export const getSalesTransactions = () => {
  try {
    const data = localStorage.getItem(TRANSACTIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to load transactions', e);
    return [];
  }
};

/**
 * Save a new transaction bill
 */
export const saveTransaction = (transaction) => {
  try {
    const current = getSalesTransactions();
    const updated = [transaction, ...current];
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updated));
    incrementBillNumber();
    return true;
  } catch (e) {
    console.error('Failed to save transaction', e);
    return false;
  }
};

/**
 * Delete a transaction by ID
 */
export const deleteTransaction = (id) => {
  try {
    const current = getSalesTransactions();
    const updated = current.filter(t => t.id !== id);
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updated));
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * Get product catalog
 */
export const getProducts = () => {
  try {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : INITIAL_PRODUCTS;
  } catch (e) {
    return INITIAL_PRODUCTS;
  }
};

/**
 * Save updated product list
 */
export const saveProducts = (products) => {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    return true;
  } catch (e) {
    return false;
  }
};
