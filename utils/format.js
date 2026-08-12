/** Utilitas format & konstanta Nexezy */

export const FREE_SHIPPING_THRESHOLD = 500000;
export const SHIPPING_COST = 20000;

export function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

/** Hitung persen diskon berdasarkan harga asli */
export function discountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/** Biaya ongkir: gratis jika subtotal >= ambang batas */
export function getShippingCost(subtotal) {
  if (subtotal <= 0 || subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_COST;
}

export function formatDate(iso) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

/** Generate nomor pesanan simulasi: SE-XXXXXXXXXX */
export function generateOrderId() {
  const date = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(
    date.getDate()
  )}${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
  return `SE-${stamp}${pad(date.getMilliseconds())}`;
}

/** Label metode pembayaran */
export const PAYMENT_LABELS = {
  transfer: "Transfer Bank",
  ewallet: "E-Wallet",
  cod: "COD (Bayar di Tempat)",
};

/** Status pesanan (dipakai admin & riwayat pembelian) */
export const ORDER_STATUS = {
  processed: { label: "Diproses", color: "amber" },
  shipped: { label: "Dikirim", color: "blue" },
  completed: { label: "Selesai", color: "green" },
  cancelled: { label: "Dibatalkan", color: "red" },
};

export const ORDER_STATUS_KEYS = Object.keys(ORDER_STATUS);

export function getOrderStatus(status) {
  return ORDER_STATUS[status] || ORDER_STATUS.processed;
}
