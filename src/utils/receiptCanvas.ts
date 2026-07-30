import QRCode from 'qrcode';
import { CartItem, Language } from '../types';

export interface ReceiptData {
  orderId: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  area: string;
  paymentMethod: string;
  cartItems: CartItem[];
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  grandTotal: number;
  pointsEarned: number;
  lang: Language;
}

/**
 * Generates a QR Code as a Data URL string.
 */
export async function generateReceiptQRCode(data: ReceiptData): Promise<string> {
  const qrText = `TP VV MART RECEIPT
Order ID: #${data.orderId}
Customer: ${data.customerName}
Phone: ${data.phone}
Total: Rs. ${data.grandTotal.toLocaleString()}
Area: ${data.area}
Date: ${data.date}
Status: VERIFIED ORDER`;

  try {
    return await QRCode.toDataURL(qrText, {
      margin: 1,
      width: 200,
      color: {
        dark: '#1B5E20',
        light: '#FFFFFF',
      },
    });
  } catch (err) {
    console.error('Failed to generate QR code', err);
    return '';
  }
}

/**
 * Renders the receipt onto an HTML5 Canvas and returns a PNG Data URL or blob for download.
 */
export async function generateReceiptImage(data: ReceiptData): Promise<string> {
  const qrDataUrl = await generateReceiptQRCode(data);

  const width = 640;
  // Calculate dynamic height based on number of items
  const baseHeight = 620;
  const itemRowHeight = 32;
  const itemsHeight = data.cartItems.length * itemRowHeight;
  const height = baseHeight + itemsHeight;

  const canvas = document.createElement('canvas');
  canvas.width = width * 2; // 2x scale for sharp high-DPI rendering
  canvas.height = height * 2;
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  // Scale context for HD resolution
  ctx.scale(2, 2);

  // Background
  ctx.fillStyle = '#FAFAFA';
  ctx.fillRect(0, 0, width, height);

  // Outer border
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  // 1. Header Box
  ctx.fillStyle = '#1B5E20';
  ctx.fillRect(16, 16, width - 32, 110);

  // Store Brand Name
  ctx.fillStyle = '#FFC107';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('TP VV MART', 32, 52);

  // Store Subtitle
  ctx.fillStyle = '#E8F5E9';
  ctx.font = '13px sans-serif';
  ctx.fillText('Jaffna & Islands Fast Grocery Delivery | யாழ்ப்பாணம்', 32, 74);
  ctx.fillText('Hospital Road, Jaffna | Hotline: +94 77 431 6842', 32, 94);

  // Header Badge "VERIFIED RECEIPT"
  ctx.fillStyle = '#FF6F00';
  ctx.beginPath();
  ctx.roundRect(width - 180, 32, 132, 28, 6);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('OFFICIAL RECEIPT', width - 168, 50);

  // 2. Order Metadata & QR Code Section
  let y = 145;

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(16, y, width - 32, 140, 12);
  ctx.fill();
  ctx.stroke();

  // Order Info Text
  ctx.fillStyle = '#1A202C';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`ORDER ID: #${data.orderId}`, 32, y + 28);

  ctx.fillStyle = '#4A5568';
  ctx.font = '12px sans-serif';
  ctx.fillText(`Date & Time: ${data.date}`, 32, y + 50);
  ctx.fillText(`Customer: ${data.customerName} (${data.phone})`, 32, y + 70);
  ctx.fillText(`Delivery Area: ${data.area}`, 32, y + 90);
  ctx.fillText(`Payment Mode: ${data.paymentMethod}`, 32, y + 110);

  // Draw QR Code Image on the right side
  if (qrDataUrl) {
    const qrImg = new Image();
    qrImg.src = qrDataUrl;
    await new Promise((resolve) => {
      qrImg.onload = resolve;
      qrImg.onerror = resolve;
    });
    ctx.drawImage(qrImg, width - 146, y + 10, 110, 110);

    ctx.fillStyle = '#1B5E20';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('SCAN TO VERIFY', width - 138, y + 130);
  }

  // 3. Items Table Header
  y += 160;

  ctx.fillStyle = '#E8F5E9';
  ctx.fillRect(16, y, width - 32, 28);

  ctx.fillStyle = '#1B5E20';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('ITEM DESCRIPTION', 28, y + 18);
  ctx.fillText('QTY', width - 210, y + 18);
  ctx.fillText('PRICE', width - 140, y + 18);
  ctx.fillText('TOTAL', width - 70, y + 18);

  y += 32;

  // Item rows
  data.cartItems.forEach((item, idx) => {
    // Alternating row background
    if (idx % 2 === 1) {
      ctx.fillStyle = '#F7FAFC';
      ctx.fillRect(16, y - 4, width - 32, itemRowHeight);
    }

    const nameText = `${item.product.nameEn} (${item.selectedWeight})`;
    ctx.fillStyle = '#2D3748';
    ctx.font = '12px sans-serif';
    
    // Truncate long name if necessary
    const truncatedName = nameText.length > 34 ? nameText.substring(0, 32) + '...' : nameText;
    ctx.fillText(truncatedName, 28, y + 16);

    ctx.fillStyle = '#4A5568';
    ctx.fillText(`${item.quantity}`, width - 200, y + 16);
    ctx.fillText(`Rs.${item.unitPrice.toLocaleString()}`, width - 140, y + 16);

    ctx.fillStyle = '#1A202C';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(`Rs.${(item.unitPrice * item.quantity).toLocaleString()}`, width - 70, y + 16);

    y += itemRowHeight;
  });

  // 4. Totals Summary Box
  y += 10;
  ctx.strokeStyle = '#CBD5E0';
  ctx.beginPath();
  ctx.moveTo(16, y);
  ctx.lineTo(width - 16, y);
  ctx.stroke();

  y += 15;

  const rightAlignX = width - 32;

  ctx.font = '12px sans-serif';
  ctx.fillStyle = '#4A5568';

  // Subtotal
  ctx.fillText('Subtotal:', width - 250, y);
  ctx.textAlign = 'right';
  ctx.fillText(`Rs. ${data.subtotal.toLocaleString()}`, rightAlignX, y);
  ctx.textAlign = 'left';

  // Loyalty Discount if applicable
  if (data.discountAmount > 0) {
    y += 22;
    ctx.fillStyle = '#2E7D32';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('Loyalty Discount:', width - 250, y);
    ctx.textAlign = 'right';
    ctx.fillText(`- Rs. ${data.discountAmount.toLocaleString()}`, rightAlignX, y);
    ctx.textAlign = 'left';
  }

  // Delivery Fee
  y += 22;
  ctx.fillStyle = '#4A5568';
  ctx.font = '12px sans-serif';
  ctx.fillText(`Delivery Fee (${data.area}):`, width - 250, y);
  ctx.textAlign = 'right';
  ctx.fillText(`Rs. ${data.deliveryFee.toLocaleString()}`, rightAlignX, y);
  ctx.textAlign = 'left';

  // Grand Total Box
  y += 18;
  ctx.fillStyle = '#FFF8E1';
  ctx.strokeStyle = '#FFC107';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(width - 270, y, 238, 38, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#D84315';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('GRAND TOTAL:', width - 258, y + 24);
  ctx.textAlign = 'right';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText(`Rs. ${data.grandTotal.toLocaleString()}`, rightAlignX - 10, y + 25);
  ctx.textAlign = 'left';

  // Loyalty Points Earned Badge
  if (data.pointsEarned > 0) {
    y += 50;
    ctx.fillStyle = '#E8F5E9';
    ctx.beginPath();
    ctx.roundRect(16, y, 240, 26, 6);
    ctx.fill();

    ctx.fillStyle = '#1B5E20';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(`★ Loyalty Points Earned: +${data.pointsEarned} PTS`, 24, y + 17);
  }

  // 5. Footer Notice & Verification Instructions
  y = height - 60;
  ctx.strokeStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.moveTo(16, y);
  ctx.lineTo(width - 16, y);
  ctx.stroke();

  y += 20;
  ctx.fillStyle = '#718096';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    'Please present this receipt QR code to store personnel or delivery team for instant order verification.',
    width / 2,
    y
  );
  ctx.fillText('Thank you for shopping at TP VV Mart, Jaffna! | தமிழ் & English Customer Support', width / 2, y + 16);

  return canvas.toDataURL('image/png');
}
