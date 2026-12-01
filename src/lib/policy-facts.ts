import { site } from '@/config/site';

/** Frases de la política de envíos y devoluciones: UNA fuente para /politicas y /llms.txt. */
export function policyPhrases() {
  const { handlingDays: h, transitDays: t } = site.shipping;
  return {
    onlyUs: 'solo dentro de Estados Unidos',
    handling: `${h.min}–${h.max} días hábiles`,
    transit: `${t.min}–${t.max} días hábiles`,
    noReturns: 'no aceptamos devoluciones por cambio de opinión',
    defectKinds: 'dañado, defectuoso o equivocado',
    defectWindow: `dentro de los ${site.returns.days} días siguientes a la entrega`,
    claimHow: 'con una foto y tu número de pedido',
  } as const;
}

/**
 * Aviso de devoluciones junto al botón de pagar de Stripe Checkout (decisión 4 de docs/legal). Mismas frases que
 * /politicas: si cambia la política, cambia el pago. Stripe admite hasta 1.200 caracteres.
 */
export function checkoutReturnsNotice(): string {
  const f = policyPhrases();
  return `Cada pieza se imprime a pedido: ${f.noReturns}. Si llega ${f.defectKinds}, escríbenos ${f.defectWindow} y te enviamos un reemplazo o te devolvemos el dinero.`;
}
