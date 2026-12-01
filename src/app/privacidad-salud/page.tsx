import type { Metadata } from 'next';
import Link from 'next/link';
import { copy } from '@/content';

export const metadata: Metadata = {
  title: { absolute: copy.saludPrivacidad.title },
  description: copy.saludPrivacidad.description,
  alternates: { canonical: '/privacidad-salud' },
};

/**
 * Política de datos de salud del consumidor (decisión 2 de docs/legal/README.md, 2026-12-01): página propia, enlazada
 * desde el pie de todas las páginas (también la home), como pide la My Health My Data Act de Washington. Solo lo que
 * esa ley exige. Esta página no se mide (`isUnmeasuredPath`). Texto en copy.json → saludPrivacidad; promesas con test.
 */
export default function PrivacidadSalud() {
  const t = copy.saludPrivacidad;
  return (
    <article className="doc">
      <span className="mono">{t.vigencia}</span>
      <h1>{t.h1}</h1>
      <p>{t.intro}</p>
      {t.sections.map((s) => (
        <section key={s.id}>
          <h2 id={s.id}>{s.h2}</h2>
          <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </section>
      ))}
      <p>{t.edad}</p>
      <p>{t.generalBefore}<Link href="/politicas">{t.generalLink}</Link>{t.generalAfter}</p>
    </article>
  );
}
