# Legal: estado y runbook (paso 4 de medición)

Plan general: `docs/ideas/medicion-y-descubrimiento.md` §5. Lo que se le manda al abogado: `paquete-abogado.md`.

## Dónde estamos (30-11-2026)

- Rama `politica-abogado`. Paquete para el abogado escrito. Arreglo de código hecho: ningún correo ni `cs_…` sale a
  Google en `page_location`/`page_referrer` (hallazgo del Rompedor; tests rojo → verde).
- Equipo que trabajó: Auditor código↔política (mapa de datos), Especialista «mínimo legal», Especialista «exposición
  máxima», Rompedor de política, Investigador de contratación legal.
- **Nada está en producción**: la compuerta de F3 bloquea el deploy. La revisión llega antes de publicar, que es lo
  que se busca.

## Cómo lo hace la industria a este tamaño (y lo que hacemos)

- Lo normal: generador (Termly, iubenda, ~$15–20/mes) **o** revisión a tarifa fija de un abogado. Un generador da
  texto, no comprueba que sea verdad; ante la FTC (§5) lo que cuenta es que la política coincida con lo que haces.
- Nosotros ya tenemos lo que el generador no da: un mapa de datos sacado del código. Falta el criterio legal, y solo
  hace falta para un puñado de preguntas (la ley de salud de Washington sobre todo).

## Runbook para contratar (Luis)

1. **Consulta de la Florida Bar Lawyer Referral Service: $25 / 30 min.** floridabar.org/public/lrs (o por teléfono).
   Pedir un abogado de **privacidad / e-commerce**. Llevar las preguntas 1–4 del paquete (Washington MHMDA) y
   preguntarle a quién recomienda para la revisión completa.
2. **Revisión a tarifa fija** de política + términos: ContractsCounsel u otro, ~$700–1.100 (precios de ofertas, no
   auditados). Mandar `paquete-abogado.md` exportado a PDF.
3. Filtro para la primera llamada:
   - ¿Cuántas políticas de privacidad de e-commerce revisó el último año?
   - ¿Ha trabajado con My Health My Data (Washington)?
   - ¿Tarifa fija? ¿Qué incluye y cuántas rondas de cambios?
   - ¿Revisa nuestras prácticas reales o solo el texto? (Le damos el mapa de datos.)
   - Si lo de Washington se complica, ¿cuánto cuesta la siguiente fase?
4. No hace falta licencia de Florida para opinar sobre privacidad; sí para ley aplicable y arbitraje en Florida.
   CIPP/US (IAPP) es buena señal, no requisito.

**Coste estimado del primer año:** ~$750–1.350.

## Decisiones abiertas (con la recomendación del CTO)

1. **No mandar a GA4 nada de las páginas del reto** (ni la visita ni `sign_up`). Recomendado. Los dos especialistas
   coinciden: corta de raíz el riesgo de «compartir datos de salud» en Washington y los reclamos de CIPA. Las altas
   se cuentan en Postgres (F3). Cambia una frase de la política.
2. **Política de datos de salud separada**, enlazada desde la home (Washington). Recomendado hacerla antes de abrir
   F3, sin esperar al abogado: es barata y los dos especialistas la ven necesaria si la ley aplica.
3. **Visitantes de la UE: banner o no medir allí.** Recomendación: esperar la respuesta del abogado (pregunta 13). El
   banner ya está hecho y probado.
4. **«Sin devoluciones» visible en el pago** (texto propio en Stripe Checkout). Recomendado: cuesta una línea.
5. **Términos completos con casilla de aceptación** en el pago. El texto se escribe DESPUÉS de las respuestas del
   abogado (arbitraje sí/no lo decide él).

## Orden de ejecución

1. Luis: decide 1, 2 y 4 → yo: código y texto nuevo de la política (TDD), en esta rama.
2. Luis: consulta de $25 + contratación de la revisión → manda el paquete.
3. Con las respuestas: Términos, texto final, decisión 3.
4. Antes de publicar: runbook de consola de GA4 hecho (ver el doc de medición). Sin eso la sección de medición es falsa.

## Deliberadamente NO hecho

- No reescribimos la política antes de que Luis decida 1, 2 y 4: cada frase es una promesa ante la FTC.
- Sin auditoría de accesibilidad (WCAG) todavía. Riesgo real (cartas ADA en Florida), pero es otro proyecto.
- Membresía, vídeo incrustado y la app del Ciclo reabren esta revisión: no se lanzan sin pasar por aquí.
