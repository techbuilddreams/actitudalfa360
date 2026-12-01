// @vitest-environment jsdom
// Decisión 2 de docs/legal (Luis, 2026-12-01): política de datos de salud SEPARADA, enlazada desde la home.
// Contenido que pide la My Health My Data Act de Washington (RCW 19.373.020): categorías y para qué, de dónde salen,
// qué se comparte y con quién, y cómo ejercer los derechos. Sin contenido que la ley no exija (pregunta 4 del paquete).
// Las promesas del reto (antes en /politicas#privacidad-reto) viven aquí: cada una es un requisito de F3.
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import PrivacidadSalud from '@/app/privacidad-salud/page';
import { SiteFooter } from '@/components/site-footer';
import sitemap from '@/app/sitemap';
import { site } from '@/config/site';
import { formatLongDate } from '@/lib/format-long-date';

afterEach(cleanup);

const section = (id: string) => {
  const h = document.getElementById(id);
  if (!h) throw new Error(`falta #${id}`);
  return h.nextElementSibling!.textContent!;
};
const all = () => document.querySelector('article')!.textContent!;

describe('/privacidad-salud', () => {
  it('se titula como lo nombra la ley y dice su fecha de vigencia', () => {
    render(<PrivacidadSalud />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/datos de salud del consumidor/i);
    expect(all()).toContain(`Vigente desde el ${formatLongDate(site.privacy.effectiveDate)}`);
  });

  it('qué recogemos y para qué: correo, zona horaria, nivel, cuatro casillas, membresía; nada de peso, medidas ni síntomas', () => {
    render(<PrivacidadSalud />);
    const text = section('que-recogemos');
    for (const re of [/correo/, /zona horaria/, /nivel/, /cuatro casillas/, /membresía/, /puntuación/]) expect(text).toMatch(re);
    expect(text).toMatch(/no guardamos peso, medidas ni síntomas/);
    expect(text).toMatch(/promesa.*no la guardamos/);
  });

  it('dice también lo que queda en los registros de Vercel al apuntarse (IP y página): «nada más» no puede callarlo', () => {
    render(<PrivacidadSalud />);
    expect(section('que-recogemos')).toMatch(/registros de Vercel/);
  });
  it('no dice que en el reto «no hay» Google Analytics: dice que no le envía nada', () => {
    render(<PrivacidadSalud />);
    expect(section('con-quien')).not.toMatch(/no hay Google Analytics/);
    expect(section('con-quien')).toMatch(/no se envía nada a Google Analytics/);
  });

  it('de dónde salen: solo de la persona', () => {
    render(<PrivacidadSalud />);
    expect(section('de-donde')).toMatch(/Solo de ti/);
  });

  it('con quién: no se venden ni se comparten; los encargados por nombre; ni anuncios ni Google Analytics', () => {
    render(<PrivacidadSalud />);
    const text = section('con-quien');
    expect(text).toMatch(/No los vendemos ni los compartimos/);
    for (const p of ['Resend', 'Supabase', 'Vercel']) expect(text).toContain(p);
    expect(text).toMatch(/anuncios/);
    expect(text).toMatch(/Google Analytics/);
  });

  it('cuánto: baja con un clic, casillas borradas en N días, correo en lista de bajas', () => {
    render(<PrivacidadSalud />);
    const text = section('cuanto');
    expect(text).toMatch(/un clic/);
    expect(text).toContain(`borramos tus casillas en ${site.privacy.deleteAfterUnsubscribeDays} días`);
    expect(text).toMatch(/lista de bajas/);
  });

  it('derechos: confirmar y ver (con la lista de con quién), borrar, retirar el permiso y apelar ante el Fiscal General', () => {
    render(<PrivacidadSalud />);
    const text = section('derechos');
    for (const re of [/confirmar/i, /ver/i, /borrar/i, /retirar/i, /apelar/i, /Fiscal General de Washington/]) expect(text).toMatch(re);
    expect(text).toContain(site.email);
    expect(text).toContain(`Respondemos en ${site.privacy.responseDays} días`);
  });

  it('es para mayores de 18 y enlaza a la política general', () => {
    render(<PrivacidadSalud />);
    expect(all()).toMatch(/mayores de 18/);
    expect([...document.querySelectorAll('article a')].some((a) => a.getAttribute('href') === '/politicas')).toBe(true);
  });

  it('sin marcadores sin rellenar', () => {
    render(<PrivacidadSalud />);
    expect(all()).not.toMatch(/\{\w+\}/);
  });
});

describe('enlace desde la home (MHMDA: «prominently publish a link on its homepage»)', () => {
  it('el pie, que va en todas las páginas y también en la home, enlaza a /privacidad-salud', () => {
    render(<SiteFooter />);
    const link = screen.getByRole('link', { name: /datos de salud/i });
    expect(link.getAttribute('href')).toBe('/privacidad-salud');
  });
  it('está en el sitemap', () => {
    expect(sitemap().map((e) => e.url)).toContain(`${site.url}/privacidad-salud`);
  });
});
