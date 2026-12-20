const STORAGE_KEY = 'uninter_taquari_clicks_v1';

export type TrackedButtonKey =
  | 'whatsapp'
  | 'whatsapp_flutuante'
  | 'whatsapp_aluno'
  | 'agendar_orientacao'
  | 'cursos_graduacao'
  | 'cursos_pos'
  | 'avaliar_google'
  | 'univirtus'
  | 'consulta_curso';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackClick(buttonKey: TrackedButtonKey, targetUrl?: string): void {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const counts: Record<string, number> = raw ? JSON.parse(raw) : {};
    counts[buttonKey] = (counts[buttonKey] ?? 0) + 1;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'portal_click', {
        event_category: 'engagement',
        event_label: buttonKey,
        link_url: targetUrl,
      });
    }
  } catch {
    // Ignore storage errors in restricted in-app browsers
  }
}
