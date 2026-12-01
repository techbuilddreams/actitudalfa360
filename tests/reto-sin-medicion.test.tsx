// @vitest-environment jsdom
// Decisión 1 de docs/legal (Luis, 2026-12-01): nada de las páginas del reto llega a Google, ni la visita ni el alta.
// Riesgo que cierra: «compartir datos de salud» (Washington MHMDA) y reclamos de intercepción (CIPA).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ConsentManager, type ConsentText } from '@/components/consent/consent-manager';
import { loadGtag } from '@/components/consent/gtag';
import { CAMPAIGN_KEY } from '@/lib/attribution-client';
import { createAnalytics } from '@/lib/analytics';
import type { ConsentDecision } from '@/domain/consent';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

type Win = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
const w = window as Win;
const ID = 'G-TEST123';
const KILL = `ga-disable-${ID}`;
const flags = window as unknown as Record<string, unknown>;
const calls = () => (w.dataLayer ?? []).map((a) => Array.from(a as ArrayLike<unknown>));
const pageViews = () => calls().filter((c) => c[0] === 'event' && c[1] === 'page_view').map((c) => (c[2] as { page_location: string }).page_location);
const text: ConsentText = { body: 'b', policy: 'p', accept: 'Aceptar', reject: 'Rechazar', preferences: 'Preferencias de cookies', label: 'Medición' };
const decision = (d: Partial<ConsentDecision>): ConsentDecision => ({ analytics: false, showBanner: false, showPreferences: false, ...d });

function reset() {
  delete flags[KILL];
  delete w.dataLayer;
  delete w.gtag;
  document.head.querySelectorAll('script').forEach((s) => s.remove());
  window.localStorage.clear();
}
beforeEach(reset);
afterEach(() => { cleanup(); reset(); window.history.replaceState(null, '', '/'); pathname = '/'; });

function go(path: string) {
  pathname = path.split('?')[0]!;
  window.history.replaceState(null, '', path);
}

function mount(d: Partial<ConsentDecision>) {
  const load = vi.fn(loadGtag);
  // UNA instancia, como el singleton de producción: con una nueva por render, todo quedaría en cola y nada se vería.
  const analytics = createAnalytics();
  const view = render(<ConsentManager measurementId={ID} decision={decision(d)} text={text} analytics={analytics} load={load} reload={vi.fn()} />);
  const navigate = (path: string) => {
    go(path);
    view.rerender(<ConsentManager measurementId={ID} decision={decision(d)} text={text} analytics={analytics} load={load} reload={vi.fn()} />);
  };
  return { load, navigate };
}

describe('el reto no se mide', () => {
  it('entrar por /reto-30-dias con permiso: no se carga gtag, no hay page_view y la campaña no se recuerda', () => {
    go('/reto-30-dias?utm_source=tiktok&utm_campaign=reto');
    const { load } = mount({ analytics: true });
    expect(load).not.toHaveBeenCalled();
    expect(w.dataLayer).toBeUndefined();
    expect(document.head.querySelector('script')).toBeNull();
    expect(window.localStorage.getItem(CAMPAIGN_KEY)).toBeNull();
  });

  it('de / al reto en el cliente: page_view de / y NINGUNO del reto; gtag.js queda apagado mientras esté allí', () => {
    go('/');
    const { navigate } = mount({ analytics: true });
    expect(pageViews()).toEqual([`${window.location.origin}/`]);
    act(() => navigate('/reto-30-dias'));
    expect(pageViews()).toEqual([`${window.location.origin}/`]);
    expect(flags[KILL]).toBe(true);
  });

  it('al salir del reto a una página medida, gtag.js vuelve y se mide esa página', () => {
    go('/');
    const { navigate } = mount({ analytics: true });
    act(() => navigate('/reto-30-dias'));
    act(() => navigate('/productos/taza-negra-15oz'));
    expect(flags[KILL]).toBe(false);
    expect(pageViews()).toEqual([`${window.location.origin}/`, `${window.location.origin}/productos/taza-negra-15oz`]);
  });

  it('entrar por el reto y luego ir a /: ahí sí se carga y se mide', () => {
    go('/reto-30-dias');
    const { load, navigate } = mount({ analytics: true });
    act(() => navigate('/'));
    expect(load).toHaveBeenCalledOnce();
    expect(pageViews()).toEqual([`${window.location.origin}/`]);
  });

  it('aceptar el banner (UE) estando en el reto guarda la elección, pero no carga nada hasta salir del reto', () => {
    go('/reto-30-dias');
    const { load, navigate } = mount({ showBanner: true, showPreferences: true });
    fireEvent.click(screen.getByRole('button', { name: text.accept }));
    expect(document.cookie).toContain('aa_consent=v1.granted');
    expect(load).not.toHaveBeenCalled();
    expect(w.dataLayer).toBeUndefined();
    act(() => navigate('/'));
    expect(load).toHaveBeenCalledOnce();
    expect(pageViews()).toEqual([`${window.location.origin}/`]);
    document.cookie = 'aa_consent=; Max-Age=0; Path=/';
  });

  it('fuera del reto no cambia nada: aceptar el banner en / manda el page_view de esa página', () => {
    go('/');
    mount({ showBanner: true, showPreferences: true });
    fireEvent.click(screen.getByRole('button', { name: text.accept }));
    expect(pageViews()).toEqual([`${window.location.origin}/`]);
    document.cookie = 'aa_consent=; Max-Age=0; Path=/';
  });

  it('la política de datos de salud tampoco se mide', () => {
    go('/privacidad-salud');
    const { load } = mount({ analytics: true });
    expect(load).not.toHaveBeenCalled();
  });
});
