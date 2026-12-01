import { describe, expect, it } from 'vitest';
import { formatLongDate } from '@/lib/format-long-date';

describe('formatLongDate: fecha de vigencia de una política', () => {
  it('«1 de diciembre de 2026», sin depender del ICU ni de la zona horaria', () => {
    expect(formatLongDate('2026-12-01')).toBe('1 de diciembre de 2026');
    expect(formatLongDate('2027-01-31')).toBe('31 de enero de 2027');
  });
  it('una fecha mal escrita falla en voz alta (una política sin fecha válida no se publica)', () => {
    expect(() => formatLongDate('2026-13-01')).toThrow();
    expect(() => formatLongDate('1/12/2026')).toThrow();
    expect(() => formatLongDate('2026-02-30')).toThrow();
  });
});
