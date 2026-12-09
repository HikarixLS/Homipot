import {
  STORE_INFO,
  calculatePromoDiscount,
  findPromoCode,
} from '../data/homipotData.js';

export function calculateOrderTotals(items, promoCode) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const promo = findPromoCode(promoCode);
  const discount = calculatePromoDiscount(promoCode, subtotal);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const qualifiesForFreeship =
    promo?.type === 'freeship' || discountedSubtotal >= STORE_INFO.freeshipThreshold;
  const shippingFee =
    items.length === 0 || qualifiesForFreeship ? 0 : STORE_INFO.standardShippingFee;

  return {
    subtotal,
    discount,
    shippingFee,
    grandTotal: discountedSubtotal + shippingFee,
    promo,
    qualifiesForFreeship,
  };
}

export function normalizeVietnamesePhone(value) {
  return value.replace(/\s+/g, '');
}

export function isValidVietnamesePhone(value) {
  return /^0\d{9}$/.test(normalizeVietnamesePhone(value));
}

export function createOrderCode(existingOrders = []) {
  const usedCodes = new Set(existingOrders.map((order) => order.orderCode));
  const year = new Date().getFullYear();
  let orderCode;

  do {
    orderCode = `#HP-${year}${Math.floor(1000 + Math.random() * 9000)}`;
  } while (usedCodes.has(orderCode));

  return orderCode;
}

export function formatOrderForCopy(order) {
  const itemLines = order.items
    .map(
      (item) =>
        `- ${item.name} (${item.variantLabel}) x${item.quantity}: ${new Intl.NumberFormat(
          'vi-VN'
        ).format(item.unitPrice * item.quantity)}đ`
    )
    .join('\n');

  return [
    `ĐƠN HÀNG HOMIPOT ${order.orderCode}`,
    `Khách hàng: ${order.fullName}`,
    `Số điện thoại: ${order.phone}`,
    `Địa chỉ: ${order.address}`,
    order.note ? `Ghi chú: ${order.note}` : '',
    'Sản phẩm:',
    itemLines,
    `Tạm tính: ${new Intl.NumberFormat('vi-VN').format(order.subtotal)}đ`,
    `Giảm giá: -${new Intl.NumberFormat('vi-VN').format(order.discount)}đ`,
    `Phí giao hàng: ${new Intl.NumberFormat('vi-VN').format(order.shippingFee)}đ`,
    `Tổng thanh toán: ${new Intl.NumberFormat('vi-VN').format(order.total)}đ`,
    `Thanh toán: ${order.paymentMethod === 'cod' ? 'COD' : 'Chuyển khoản ngân hàng'}`,
  ]
    .filter(Boolean)
    .join('\n');
}
