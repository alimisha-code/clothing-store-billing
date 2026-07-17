/**
 * Formats amount into Indian Rupee (INR) currency representation
 */
export const formatCurrency = (amount) => {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  }).format(num);
};

/**
 * Format date into clean string (e.g., 17 Jul 2026)
 */
export const formatDate = (dateInput) => {
  const date = dateInput ? new Date(dateInput) : new Date();
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

/**
 * Format time (e.g., 03:45 PM)
 */
export const formatTime = (dateInput) => {
  const date = dateInput ? new Date(dateInput) : new Date();
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

/**
 * Format full date and time string
 */
export const formatDateTime = (dateInput) => {
  return `${formatDate(dateInput)} ${formatTime(dateInput)}`;
};

/**
 * Generate sequential readable invoice number
 */
export const generateInvoiceNumber = (sequence = 1001) => {
  const year = new Date().getFullYear();
  return `CS-${year}-${sequence}`;
};
