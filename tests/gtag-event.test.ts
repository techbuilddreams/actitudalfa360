import { describe, expect, it, vi } from 'vitest';
import { gtagEvent } from '@/components/consent/gtag';

/** Sin page_location explícito, gtag.js manda document.location con la query entera (correo, cs_ de /gracias). */
const fakeWin = (href: string, referrer = '') => {
  const gtag = vi.fn();
  return { gtag, win: { gtag, location: { href }, document: { referrer } } as unknown as Window };
};

describe('gtagEvent: ningún evento sale con la URL cruda', () => {
  it('un evento lleva page_location saneado, no la query con un correo', () => {
    const { gtag, win } = fakeWin('https://a.com/productos/taza?email=ana%40x.com&utm_source=tiktok');
    gtagEvent('view_item', { currency: 'USD' }, win);
    expect(gtag).toHaveBeenCalledWith('event', 'view_item', expect.objectContaining({
      currency: 'USD', page_location: 'https://a.com/productos/taza?utm_source=tiktok',
    }));
  });

  it('el referrer de /gracias no saca el ID de la sesión de Stripe', () => {
    const { gtag, win } = fakeWin('https://a.com/', 'https://a.com/gracias?pedido=cs_live_abc');
    gtagEvent('view_item', { currency: 'USD' }, win);
    expect(gtag.mock.calls[0]![2]).toMatchObject({ page_referrer: 'https://a.com/gracias' });
    expect(JSON.stringify(gtag.mock.calls)).not.toContain('cs_live');
  });

  it('el page_location propio del page_view se respeta', () => {
    const { gtag, win } = fakeWin('https://a.com/p?x=1');
    gtagEvent('page_view', { page_location: 'https://a.com/p', page_title: 'P' }, win);
    expect(gtag.mock.calls[0]![2]).toMatchObject({ page_location: 'https://a.com/p', page_title: 'P' });
  });

  it('si se viene del reto (o de /privacidad-salud), el referrer se queda en el origen: la visita al reto no sale', () => {
    for (const ref of ['https://a.com/reto-30-dias?utm_source=tiktok', 'https://a.com/privacidad-salud']) {
      const { gtag, win } = fakeWin('https://a.com/', ref);
      gtagEvent('page_view', { page_location: 'https://a.com/' }, win);
      expect(gtag.mock.calls[0]![2]).toMatchObject({ page_referrer: 'https://a.com/' });
      expect(JSON.stringify(gtag.mock.calls)).not.toMatch(/reto|salud|tiktok/);
    }
  });
});
