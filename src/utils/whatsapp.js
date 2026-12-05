import { formatPrice } from '../data/products';

export const getWhatsAppNumber = () => {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER || '916355047670';
  const digits = raw.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits;
};

export const getDisplayPhone = () => {
  const num = getWhatsAppNumber();
  if (num.startsWith('91') && num.length === 12) {
    const local = num.slice(2);
    return `+91 ${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`;
  }
  return `+${num}`;
};

export const openWhatsAppWithText = (text) => {
  const number = getWhatsAppNumber();
  const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};

export const getDirectWhatsAppUrl = (
  message = 'Hi KJ Handmade House! I would like to know more about your handmade crochet products.'
) => {
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

export const sendOrderToWhatsApp = (items, subtotal, customer) => {
  const lines = [
    `*New Order — KJ Handmade House*`,
    `--------------------------------`,
    `*Order Items:*`,
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name}${item.size ? ` (${item.size})` : ''} × ${item.quantity} = ${formatPrice(
          item.price * item.quantity
        )}`
    ),
    `--------------------------------`,
    `*Subtotal:* ${formatPrice(subtotal)}`,
    ``,
    `*Customer Details:*`,
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}${customer.city ? `, ${customer.city}` : ''}${
      customer.pincode ? ` - ${customer.pincode}` : ''
    }`,
  ];

  if (customer.notes?.trim()) {
    lines.push(`Notes / Custom Request: ${customer.notes.trim()}`);
  }

  lines.push('', 'Please confirm availability and payment details. Thank you!');
  openWhatsAppWithText(lines.join('\n'));
};

export const sendQuickProductToWhatsApp = (product, size, quantity = 1) => {
  const text = [
    `Hi KJ Handmade House! I'd like to order:`,
    `*Product:* ${product.name}`,
    `*Size / Option:* ${size || product.size}`,
    `*Quantity:* ${quantity}`,
    `*Price:* ${formatPrice(product.price * quantity)}`,
    ``,
    `Please share availability and order confirmation details.`,
  ].join('\n');

  openWhatsAppWithText(text);
};

export const sendContactToWhatsApp = ({ firstName, lastName, email, message }) => {
  const text = [
    `*New Inquiry — KJ Handmade House*`,
    `Name: ${firstName} ${lastName}`.trim(),
    `Email / Contact: ${email}`,
    ``,
    `*Message:*`,
    message,
  ].join('\n');

  openWhatsAppWithText(text);
};
