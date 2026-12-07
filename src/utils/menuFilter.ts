import type { MenuFilterTab, MenuItem } from '../data/warungData';

export function filterMenuItems(items: MenuItem[], activeTab: MenuFilterTab): MenuItem[] {
  switch (activeTab) {
    case 'food':
      return items.filter((item) => item.category === 'food');
    case 'drink':
      return items.filter((item) => item.category === 'drink');
    case 'bestseller':
      return items.filter((item) => item.isBestSeller);
    case 'all':
    default:
      return items;
  }
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function getMenuCounts(items: MenuItem[]) {
  return {
    all: items.length,
    food: items.filter((item) => item.category === 'food').length,
    drink: items.filter((item) => item.category === 'drink').length,
    bestseller: items.filter((item) => item.isBestSeller).length,
  };
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Warung Makan Mba Mery ${address}`,
  )}`;
}

export function getNextSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

export function getPrevSlideIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current - 1 + total) % total;
}

export function resolveSwipeDirection(
  offsetX: number,
  velocityX: number,
): 'next' | 'prev' | null {
  const swipePower = Math.abs(offsetX) * Math.max(1, Math.abs(velocityX) / 250);
  if (offsetX < -45 || (velocityX < -300 && offsetX < -15) || (offsetX < 0 && swipePower > 140)) {
    return 'next';
  }
  if (offsetX > 45 || (velocityX > 300 && offsetX > 15) || (offsetX > 0 && swipePower > 140)) {
    return 'prev';
  }
  return null;
}
