// @vitest-environment jsdom
// Cada frase de la política es una promesa ante la FTC (§5): estos tests atan el texto a lo que hace el código.
// Mapa de datos: docs/legal/paquete-abogado.md §2. Cambios decididos: §3 y docs/legal/README.md.
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import Politicas from '@/app/politicas/page';
import { site } from '@/config/site';
import { formatLongDate } from '@/lib/format-long-date';

afterEach(cleanup);

const after = (id: string) => {
  const h = document.getElementById(id);
  if (!h) throw new Error(`falta #${id}`);
  return h.nextElementSibling!.textContent!;
};
const all = () => document.querySelector('article')!.textContent!;

describe('/politicas: fecha de vigencia y cambios (§3.4)', () => {
  it('dice la fecha exacta de vigencia, no «noviembre 2026»', () => {
    render(<Politicas />);
    expect(all()).toContain(`Vigente desde el ${formatLongDate(site.privacy.effectiveDate)}`);
    expect(all()).not.toMatch(/Actualizado: \w+ \d{4}/);
  });
  it('tiene «Cambios a esta política»: dónde se publica, con su fecha, y aviso por correo si el cambio es importante', () => {
    render(<Politicas />);
    expect(screen.getByRole('heading', { level: 2, name: /cambios a esta política/i }).id).toBe('cambios');
    const text = after('cambios');
    expect(text).toMatch(/fecha de vigencia/);
    expect(text).toMatch(/por correo/);
  });
});

describe('/politicas: una sola lista de lo que recogemos (§3.2)', () => {
  it('compra, tarjeta, reto, medición, registros y la cookie propia, en la misma lista', () => {
    render(<Politicas />);
    const text = after('datos');
    for (const re of [/nombre/, /correo/, /dirección de envío/, /Stripe/, /tarjeta/, /reto/, /dirección IP/, /cookies/, /utm_/, /registros/, /aa_consent/])
      expect(text).toMatch(re);
  });
  it('ya no dice que «solo» pedimos nombre, correo y dirección (contradecía la medición)', () => {
    render(<Politicas />);
    expect(all()).not.toMatch(/Solo pedimos los datos/);
  });
  it('no promete que no pedimos teléfono de más: dice que no lo pedimos (el pago lo tiene apagado)', () => {
    render(<Politicas />);
    expect(after('datos')).toMatch(/No te pedimos teléfono/);
  });
});

describe('/politicas: con quién se comparten, por nombre (§3.1)', () => {
  it('nombra a cada encargado del mapa de datos', () => {
    render(<Politicas />);
    const text = after('encargados');
    for (const p of ['Stripe', 'Printify', 'Supabase', 'Vercel', 'Hostinger', 'Google', 'Resend']) expect(text).toContain(p);
  });
  it('dice que Printify recibe también el correo (nos manda el rastreo)', () => {
    render(<Politicas />);
    const printify = [...document.querySelectorAll('#encargados + ul li')].find((li) => li.textContent!.includes('Printify'))!.textContent!;
    expect(printify).toMatch(/correo/);
  });
  it('ya no dice que compartimos «únicamente» con la imprenta y la transportista', () => {
    render(<Politicas />);
    expect(all()).not.toMatch(/únicamente con nuestro socio/);
  });
  it('no vende ni usa los datos para anuncios', () => {
    render(<Politicas />);
    expect(after('usos')).toMatch(/No vendemos tus datos/);
  });
});

describe('/politicas: cuánto se guarda (§3.3)', () => {
  it('pone plazo a los pedidos y dice el de cada cosa', () => {
    render(<Politicas />);
    const text = after('conservacion');
    expect(text).toContain(`${site.privacy.orderRetentionYears} años`);
    expect(text).toMatch(/14 meses/);
    expect(text).toMatch(/90 días/);
    expect(text).toMatch(/6 meses/);
  });
});

describe('/politicas: derechos (§3.6)', () => {
  it('ver, corregir y borrar; a quién escribir y en qué plazo', () => {
    render(<Politicas />);
    const text = after('derechos');
    for (const re of [/ver/, /corregir/, /borrar/]) expect(text).toMatch(re);
    expect(text).toContain(site.email);
    expect(text).toContain(`${site.privacy.responseDays} días`);
  });
});

describe('/politicas: señales del navegador (§3.5)', () => {
  it('respeta Global Privacy Control, no responde a Do Not Track, y lo dice', () => {
    render(<Politicas />);
    const text = after('senales');
    expect(text).toMatch(/Global Privacy Control/);
    expect(text).toMatch(/no respondemos a la señal Do Not Track/i);
  });
});

describe('/politicas: menores', () => {
  it('no dirigida a menores de 13; el reto, solo mayores de 18', () => {
    render(<Politicas />);
    const text = after('menores');
    expect(text).toMatch(/13 años/);
    expect(text).toMatch(/18/);
  });
});

describe('/politicas: el reto tiene su propia política (decisión 2)', () => {
  it('#privacidad-reto existe (anclas viejas) y enlaza a /privacidad-salud', () => {
    render(<Politicas />);
    const h = screen.getByRole('heading', { level: 3, name: /reto/i });
    expect(h.id).toBe('privacidad-reto');
    expect(h.nextElementSibling!.querySelector('a')!.getAttribute('href')).toBe('/privacidad-salud');
  });
});

describe('/politicas: qué medimos y por qué', () => {
  const list = () => document.querySelector('#medicion + ul')!.textContent!;
  it('subsección #medicion dentro de Privacidad', () => {
    render(<Politicas />);
    expect(screen.getByRole('heading', { level: 3, name: /medimos/i }).id).toBe('medicion');
  });
  it('dice herramienta, qué se mide, para qué, cuánto se guarda y cómo decir no', () => {
    render(<Politicas />);
    const text = list();
    for (const re of [/Google Analytics 4/, /productos? que ves/, /empiezas a pagar/, /14 meses/, /Global Privacy Control/, /Preferencias de cookies/])
      expect(text).toMatch(re);
  });
  it('decisión 1: ya no mide el alta en el reto, y dice que las páginas del reto no se miden', () => {
    render(<Politicas />);
    const text = list();
    expect(text).not.toMatch(/te apuntas al reto/);
    expect(text).not.toMatch(/alguien se apuntó/);
    expect(text).toMatch(/En las páginas del reto no medimos nada/);
  });
  it('la línea roja por escrito: ni correo ni salud a la medición; sin anuncios', () => {
    render(<Politicas />);
    const text = list();
    expect(text).toMatch(/no enviamos tu correo/);
    expect(text).toMatch(/no usamos anuncios/i);
    expect(text).toMatch(/Google Signals/);
  });
  it('dice qué recibe Google y qué cookies pone (transparencia UE)', () => {
    render(<Politicas />);
    const text = list();
    expect(text).toMatch(/_ga/);
    expect(text).toMatch(/dirección IP/);
  });
});

describe('/politicas: términos', () => {
  it('sitúa la LLC en su estado real, no en Nueva York', () => {
    render(<Politicas />);
    const terms = screen.getByRole('heading', { level: 2, name: /términos/i }).nextElementSibling!.textContent!;
    expect(terms).toContain(`${site.legalName} (${site.legalState}, EE. UU.)`);
    expect(terms).not.toMatch(/Nueva York/);
  });
});

describe('/politicas: envíos y devoluciones salen de policyPhrases (Merchant Center lee esta página)', () => {
  const section = (id: string) => document.querySelector(`#${id} + p`)!.textContent!;

  it('#envios dice cada plazo y el país con las frases compartidas', async () => {
    const { policyPhrases } = await import('@/lib/policy-facts');
    render(<Politicas />);
    const f = policyPhrases();
    const text = section('envios');
    for (const s of [f.handling, f.transit, f.onlyUs]) expect(text).toContain(s);
    expect(text).not.toMatch(/todo el mundo|internacional/i);
  });

  it('#devoluciones dice no-devolución, tipos de defecto, plazo y cómo reclamar', async () => {
    const { policyPhrases } = await import('@/lib/policy-facts');
    render(<Politicas />);
    const f = policyPhrases();
    const text = section('devoluciones');
    for (const s of [f.noReturns, f.defectKinds, f.defectWindow, f.claimHow]) expect(text).toContain(s);
    expect(text).not.toMatch(/(?<!no )aceptamos devoluciones/);
  });
});

describe('/politicas: nada que el código no cumpla (Rompedor, 2026-12-01)', () => {
  it('no promete un plazo para la IP del límite de peticiones: el mapa en memoria no caduca solo', () => {
    render(<Politicas />);
    expect(all()).not.toMatch(/un minuto/);
    expect(all()).toMatch(/solo en memoria/);
  });
  it('no dice que gtag.js «ni se carga» en el reto: tras navegar en el cliente sigue en memoria, apagado', () => {
    render(<Politicas />);
    expect(all()).not.toMatch(/ni se carga/);
  });
});

describe('/politicas: sin marcadores sin rellenar', () => {
  it('ningún {marcador} llega a la página', () => {
    render(<Politicas />);
    expect(all()).not.toMatch(/\{\w+\}/);
  });
});
