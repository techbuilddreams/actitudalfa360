import type { Metadata } from 'next';
import Link from 'next/link';
import { copy } from '@/content';
import { site } from '@/config/site';
import { publicEnv } from '@/config/env';
import { formatMoney } from '@/domain/money';
import { policyPhrases } from '@/lib/policy-facts';

export const metadata: Metadata = {
  title: { absolute: copy.politicas.title },
  description: copy.politicas.description,
  alternates: { canonical: '/politicas' },
};

export default function Politicas() {
  const shipCents = publicEnv().SHIPPING_FLAT_CENTS;
  const ship = formatMoney({ cents: shipCents, currency: 'usd' });
  const f = policyPhrases();
  const t = copy.politicas;
  const p = t.privacidad;
  return (
    <article className="doc">
      <span className="mono">{t.vigencia}</span>
      <h1>Políticas</h1>

      <h2 id="envios">Envíos</h2>
      <p>Cada producto se imprime a pedido en EE. UU. La producción toma <strong>{f.handling}</strong> y la entrega <strong>{f.transit}</strong> más. {shipCents === 0 ? <>El envío es <strong>gratis</strong>.</> : <>El envío cuesta <strong>{ship}</strong> por pedido y se muestra antes de pagar.</>} Por ahora enviamos {f.onlyUs}. Cuando tu pedido salga, recibirás el número de rastreo por correo.</p>

      <h2 id="devoluciones">Devoluciones y cambios</h2>
      <p>Como cada pieza se hace especialmente para ti, {f.noReturns}. Si tu producto llega <strong>{f.defectKinds}</strong>, escríbenos <strong>{f.defectWindow}</strong> {f.claimHow}, y te enviamos un reemplazo o te devolvemos el dinero sin costo para ti.</p>

      {/* Reescrita el 2026-12-01 con las decisiones 1, 2 y 4 de docs/legal/README.md. Pendiente del abogado.
          Cada frase es una promesa ante la FTC: el texto vive en copy.json → politicas y cada promesa tiene su test. */}
      <h2 id="privacidad">Privacidad</h2>
      <p>{p.intro}</p>

      <h3 id="datos">{p.datos.h3}</h3>
      <ul>{p.datos.items.map((i) => <li key={i}>{i}</li>)}</ul>

      <h3 id="usos">{p.usos.h3}</h3>
      <ul>{p.usos.items.map((i) => <li key={i}>{i}</li>)}</ul>

      <h3 id="encargados">{p.encargados.h3}</h3>
      <ul>{p.encargados.items.map((i) => <li key={i}>{i}</li>)}</ul>

      <h3 id="conservacion">{p.conservacion.h3}</h3>
      <ul>{p.conservacion.items.map((i) => <li key={i}>{i}</li>)}</ul>

      <h3 id="derechos">{p.derechos.h3}</h3>
      <p>{p.derechos.body}</p>

      <h3 id="senales">{p.senales.h3}</h3>
      <p>{p.senales.body}</p>

      <h3 id="menores">{p.menores.h3}</h3>
      <p>{p.menores.body}</p>

      <h3 id="privacidad-reto">{t.retoPrivacy.h3}</h3>
      <p>{t.retoPrivacy.before}<Link href="/privacidad-salud">{t.retoPrivacy.link}</Link>{t.retoPrivacy.after}</p>

      {/* No se publica hasta que la consola de GA4 esté como dice el texto (§3.8 del paquete del abogado). */}
      <h3 id="medicion">{t.medicion.h3}</h3>
      <ul>{t.medicion.items.map((i) => <li key={i}>{i}</li>)}</ul>

      <h2 id="terminos">Términos</h2>
      <p>{site.name} es una marca de {site.legalName} ({site.legalState}, EE. UU.). Los precios están en dólares estadounidenses y pueden cambiar sin aviso; el precio que pagas es el que ves al confirmar. Los colores pueden variar ligeramente entre la pantalla y el producto impreso. El nombre, el sello y los diseños de {site.name} son propiedad de la marca.</p>

      <h2 id="cambios">{t.cambios.h2}</h2>
      <p>{t.cambios.body}</p>

      <h2 id="contacto">Contacto</h2>
      <p><strong>{site.email}</strong></p>
    </article>
  );
}
