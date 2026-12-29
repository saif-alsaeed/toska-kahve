/**
 * Calculates live open/closed status strictly in Asia/Jakarta (WIB) timezone.
 * Both Toska Kahve branches operate Daily 08:00–24:00 WIB per the plan.
 */
export interface OpenStatus {
  isOpen: boolean;
  currentTimeLabel: string;
  closesAt: string;
  opensAt: string;
}

export function getJakartaOpenStatus(
  openHour: number,
  closeHour: number,
  timezone = 'Asia/Jakarta'
): OpenStatus {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';

  let hour = parseInt(hourPart, 10);
  if (hour === 24) {
    hour = 0;
  }
  const minute = parseInt(minutePart, 10);
  const minutesNow = hour * 60 + minute;

  const openMinutes = openHour * 60;
  const closeMinutes = closeHour * 60; // 24 * 60 = 1440

  const isOpen = minutesNow >= openMinutes && minutesNow < closeMinutes;

  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    isOpen,
    currentTimeLabel: `${pad(hour)}:${pad(minute)} WIB`,
    opensAt: `${pad(openHour)}:00`,
    closesAt: closeHour === 24 ? '24:00' : `${pad(closeHour)}:00`,
  };
}
