export type ConversionEventName =
  | 'click_directions'
  | 'click_whatsapp'
  | 'view_menu'
  | 'click_delivery'
  | 'click_beans';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * GA4-ready event helper matching the 5 conversion events defined in the plan.
 * Pushes silently to window.dataLayer without any visible UI telemetry clutter.
 */
export function trackEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}
