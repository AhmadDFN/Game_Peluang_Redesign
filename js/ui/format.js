export const formatNumber = (value) => String(value).replace(/\B(?=(\d{3})+$)/g, '.');
export const formatPercent = (value) => `${(value * 100).toFixed(1).replace('.', ',')}%`;
export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
