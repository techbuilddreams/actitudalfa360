// Tabla fija en vez de Intl (mismo motivo que format-eta: el ICU de Node y el del navegador difieren).
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** «2026-12-01» → «1 de diciembre de 2026». Lanza si la fecha no existe: una política sin fecha válida no se publica. */
export function formatLongDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error(`Fecha no ISO: ${iso}`);
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) throw new Error(`Fecha inexistente: ${iso}`);
  return `${d} de ${MONTHS[mo - 1]} de ${y}`;
}
