import type { BagEntry, Branch, Lang } from '../types';

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  const cleanPhone = phoneRaw.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

export function buildGeneralBranchMessage(branch: Branch, lang: Lang): string {
  if (lang === 'en') {
    return `Hello Toska Kahve ${branch.shortName}, I would like to ask about menu availability or visiting hours.`;
  }
  return `Halo Toska Kahve ${branch.shortName}, saya ingin menanyakan info menu atau kunjungan.`;
}

export function buildOrderMessage(
  branch: Branch,
  bag: BagEntry[],
  lang: Lang
): string {
  const lines = bag.map((entry) => `- ${entry.item.name} x${entry.qty}`);
  if (lang === 'en') {
    return [
      `Hello Toska Kahve ${branch.shortName}, I would like to order:`,
      ...lines,
      '',
      'Please confirm dine-in prices and availability.',
    ].join('\n');
  }
  return [
    `Halo Toska Kahve ${branch.shortName}, saya ingin memesan:`,
    ...lines,
    '',
    'Mohon konfirmasi harga dine-in dan ketersediaan menu.',
  ].join('\n');
}

export function buildBeansMessage(
  branch: Branch,
  lang: Lang,
  topic: 'retail' | 'wholesale' = 'wholesale'
): string {
  if (lang === 'en') {
    if (topic === 'wholesale') {
      return `Hello Toska Kahve ${branch.shortName}, I would like to enquire about roasted beans and wholesale supply.`;
    }
    return `Hello Toska Kahve ${branch.shortName}, I would like to see your current roasted bean list and prices.`;
  }
  if (topic === 'wholesale') {
    return `Halo Toska Kahve ${branch.shortName}, saya ingin menanyakan biji kopi sangrai dan penawaran grosir (wholesale).`;
  }
  return `Halo Toska Kahve ${branch.shortName}, saya ingin menanyakan daftar biji kopi sangrai yang tersedia beserta harganya.`;
}

export interface ReserveFormValues {
  name: string;
  date: string;
  time: string;
  guests: string;
  note: string;
}

export function buildReservationMessage(
  branch: Branch,
  values: ReserveFormValues,
  lang: Lang
): string {
  const safeName = values.name.trim() || '-';
  const safeDate = values.date || '-';
  const safeTime = values.time || '-';
  const safeGuests = values.guests || '-';
  const safeNote = values.note.trim();

  if (lang === 'en') {
    const parts = [
      `Hello Toska Kahve ${branch.shortName}, I would like to request a reservation:`,
      `Name: ${safeName}`,
      `Branch: ${branch.name.en}`,
      `Date: ${safeDate}`,
      `Time: ${safeTime} WIB`,
      `Guests: ${safeGuests}`,
    ];
    if (safeNote) {
      parts.push(`Note: ${safeNote}`);
    }
    parts.push('', 'I understand the booking counts only after staff confirm.');
    return parts.join('\n');
  }

  const parts = [
    `Halo Toska Kahve ${branch.shortName}, saya ingin mengajukan reservasi:`,
    `Nama: ${safeName}`,
    `Cabang: ${branch.name.id}`,
    `Tanggal: ${safeDate}`,
    `Jam: ${safeTime} WIB`,
    `Jumlah tamu: ${safeGuests}`,
  ];
  if (safeNote) {
    parts.push(`Catatan: ${safeNote}`);
  }
  parts.push('', 'Saya memahami pemesanan baru berlaku setelah staf mengonfirmasi.');
  return parts.join('\n');
}
