import { describe, expect, it } from 'vitest';
import { checkoutReturnsNotice, policyPhrases } from '@/lib/policy-facts';

describe('checkoutReturnsNotice: el aviso de Stripe Checkout dice lo mismo que /politicas', () => {
  const f = policyPhrases();
  const notice = checkoutReturnsNotice();

  it('dice que no hay devoluciones por cambio de opinión y por qué', () => {
    expect(notice).toContain(f.noReturns);
    expect(notice).toMatch(/a pedido/);
  });
  it('dice qué sí se cubre y en qué plazo, con las mismas frases', () => {
    expect(notice).toContain(f.defectKinds);
    expect(notice).toContain(f.defectWindow);
  });
  it('cabe en el límite de Stripe para custom_text (1.200 caracteres)', () => expect(notice.length).toBeLessThanOrEqual(1200));
});
