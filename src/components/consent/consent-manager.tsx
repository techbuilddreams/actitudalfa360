'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CONSENT_COOKIE, CONSENT_MAX_AGE_DAYS, serializeConsentCookie, type ConsentChoice, type ConsentDecision } from '@/domain/consent';
import { analytics as pageAnalytics, isUnmeasuredPath, type Analytics } from '@/lib/analytics';
import { configureAttribution, forgetCampaign, rememberCampaign } from '@/lib/attribution-client';
import { clearGaCookies, gtagEvent, loadGtag, revokeGtag } from './gtag';

/** Textos (copy.json → `consent`). */
export interface ConsentText { label: string; body: string; policy: string; accept: string; reject: string; preferences: string }

interface Props {
  measurementId: string;
  /** Lo decidió el servidor con país, GPC y cookie (`resolveConsent`): sin parpadeo del banner. */
  decision: ConsentDecision;
  text: ConsentText;
  analytics?: Analytics;
  load?: (id: string) => void;
  /** Recarga tras retirar el permiso (inyectable en tests). */
  reload?: () => void;
}

function remember(choice: ConsentChoice) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${serializeConsentCookie(choice)}; Max-Age=${CONSENT_MAX_AGE_DAYS * 86_400}; Path=/; SameSite=Lax${secure}`;
}

/**
 * Enciende o apaga la medición. En la UE: banner con Aceptar y Rechazar iguales, y «Preferencias de cookies»
 * en el pie para cambiar de idea. Fuera: nada visible (GPC ya llega resuelto por el servidor).
 */
export function ConsentManager({ measurementId, decision, text: t, analytics = pageAnalytics, load = loadGtag, reload = () => window.location.reload() }: Props) {
  const [open, setOpen] = useState(decision.showBanner);
  const loaded = useRef(false);
  /** Hay permiso (del servidor al cargar, o del banner en esta página). Medir, además, depende de la página. */
  const permitted = useRef(decision.analytics);

  const start = () => {
    if (!loaded.current) load(measurementId);
    loaded.current = true;
    configureAttribution(measurementId);
    analytics.enable(gtagEvent);
    rememberCampaign();
  };

  /** El interruptor documentado de gtag.js: con `true` no sale ningún hit, tampoco los automáticos (user_engagement). */
  const setKillSwitch = (off: boolean) => {
    if (loaded.current) (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = off;
  };

  /**
   * Lo que toca en la página actual: en el reto, nada (ni se carga gtag.js, ni page_view, ni se recuerda la campaña);
   * fuera, se arranca si hay permiso y se manda (o se encola) el page_view propio.
   */
  const syncPage = () => {
    const page = window.location.pathname;
    if (isUnmeasuredPath(page)) return setKillSwitch(true);
    if (permitted.current) {
      start();
      setKillSwitch(false);
    }
    // Sin permiso aún (banner abierto), espera en la cola y sale si acepta aquí; con rechazo, se tira.
    analytics.track({ name: 'page_view', location: window.location.href, title: document.title });
  };

  useEffect(() => {
    if (!decision.analytics) {
      // Un _ga de otra visita (otra región, o elección caducada) no se queda sin permiso.
      clearGaCookies();
      forgetCampaign();
      if (!decision.showBanner) analytics.disable();
    }
    // Solo al montar: la decisión del servidor es la de esta carga de página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cada página (también en la navegación en cliente). Va DESPUÉS del efecto de arriba.
  // La ref recuerda la última ruta vista: ni re-renders ni el doble efecto de StrictMode la repiten.
  const pathname = usePathname();
  const lastPage = useRef<string | null>(null);
  useEffect(() => {
    const page = window.location.pathname;
    if (lastPage.current === page) return;
    lastPage.current = page;
    syncPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, analytics]);

  const choose = (choice: ConsentChoice) => {
    remember(choice);
    setOpen(false);
    if (choice === 'granted') {
      permitted.current = true;
      if (!isUnmeasuredPath(window.location.pathname)) start();
      return;
    }
    permitted.current = false;
    analytics.disable();
    clearGaCookies();
    forgetCampaign();
    if (!loaded.current) return;
    // gtag.js sigue en memoria y podría mandar pings sin cookies: se avisa a Google, se borra _ga y se recarga.
    // Al volver, el servidor lee la cookie y no carga nada. Por eso «re-aceptar en la misma página» no existe.
    revokeGtag(measurementId);
    reload();
  };

  return (
    <>
      {decision.showPreferences && (
        <button type="button" className="linkish" onClick={() => setOpen(true)}>{t.preferences}</button>
      )}
      {open && (
        <div className="consent" role="region" aria-label={t.label}>
          <p>{t.body} <Link href="/politicas#medicion">{t.policy}</Link>.</p>
          <div className="consent-actions">
            <button type="button" className="btn sm" onClick={() => choose('denied')}>{t.reject}</button>
            <button type="button" className="btn sm" onClick={() => choose('granted')}>{t.accept}</button>
          </div>
        </div>
      )}
    </>
  );
}

declare global {
  interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
}
