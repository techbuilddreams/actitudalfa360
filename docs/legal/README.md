# Legal: estado y runbook (paso 4 de medición)

Plan general: `docs/ideas/medicion-y-descubrimiento.md` §5. Lo que se le manda al abogado: `paquete-abogado.md`.

## Dónde estamos (01-12-2026)

- Rama `politica-abogado`. Paquete para el abogado escrito. Arreglo de código hecho: ningún correo ni `cs_…` sale a
  Google en `page_location`/`page_referrer` (hallazgo del Rompedor; tests rojo → verde).
- **Luis decidió 1, 2 y 4: sí** (01-12-2026). Hecho en esta rama, TDD:
  - 1: el reto no se mide. `isUnmeasuredPath` (`src/lib/analytics.ts`): en `/reto…` y `/privacidad-salud` gtag.js no
    se carga; si ya estaba, `ga-disable-<ID>` lo apaga hasta salir. `sign_up` eliminado.
  - 2: `/privacidad-salud` (texto en `copy.json → saludPrivacidad`), enlazada desde el pie de todas las páginas.
  - 4: `custom_text.submit` en Stripe Checkout con `checkoutReturnsNotice()` (mismas frases que /politicas).
  - Política reescrita con los cambios de §3 del paquete: lista única de datos, encargados por nombre, plazos,
    derechos (ver/corregir/borrar), GPC/DNT, menores, fecha de vigencia y «Cambios a esta política».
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

1. ✅ **Decidido sí (01-12).** **No mandar a GA4 nada de las páginas del reto** (ni la visita ni `sign_up`). Los dos especialistas
   coinciden: corta de raíz el riesgo de «compartir datos de salud» en Washington y los reclamos de CIPA. Las altas
   se cuentan en Postgres (F3). Cambia una frase de la política.
2. ✅ **Decidido sí (01-12).** **Política de datos de salud separada**, enlazada desde la home (Washington). Recomendado hacerla antes de abrir
   F3, sin esperar al abogado: es barata y los dos especialistas la ven necesaria si la ley aplica.
3. **Visitantes de la UE: banner o no medir allí.** Recomendación: esperar la respuesta del abogado (pregunta 13). El
   banner ya está hecho y probado.
4. ✅ **Decidido sí (01-12).** **«Sin devoluciones» visible en el pago** (texto propio en Stripe Checkout).
5. **Términos completos con casilla de aceptación** en el pago. El texto se escribe DESPUÉS de las respuestas del
   abogado (arbitraje sí/no lo decide él).

## Orden de ejecución

1. ~~Luis: decide 1, 2 y 4 → yo: código y texto nuevo de la política (TDD), en esta rama.~~ Hecho 01-12.
2. Luis: consulta de $25 + contratación de la revisión → manda el paquete.
3. Con las respuestas: Términos, texto final, decisión 3.
4. Antes de publicar: runbook de consola de GA4 hecho (ver el doc de medición). Sin eso la sección de medición es falsa.

## Al publicar (no olvidar)

- `site.privacy.effectiveDate` (`src/config/site.ts`) = fecha real de publicación, y otra vez cada vez que cambie el
  texto de /politicas o /privacidad-salud.
- `site.privacy.orderRetentionYears` = 7 es un techo propuesto: lo fija la respuesta a la pregunta 7. Cuando exista,
  hace falta el borrado real de pedidos viejos (hoy no hay job): la política lo promete.
- El aviso de devoluciones en Stripe se ve en el pago de prueba: comprobarlo en un Checkout de test antes de abrir.
  (El cableado en `container.ts` no tiene test: un `returnsNotice: ''` se publicaría sin aviso. Lo cubre esta prueba.)
- Prueba en navegador real (pestaña Red, filtro `collect`): de `/` al reto en el cliente, y quedarse/cerrar la pestaña
  allí → cero peticiones a Google. Los tests usan un gtag falso; que gtag.js respete `ga-disable` al vuelo no está probado.
- Si se activa el export GA4→BigQuery (plan de medición), la frase «Google borra… a los 14 meses» deja de ser
  cierta: hay que fijar la caducidad de las tablas o cambiar el texto ANTES.
- F3: las promesas de /privacidad-salud (baja con un clic, borrado a 30 días, Resend) describen F3; hoy
  `LogRetoSignup` no guarda nada. Revisarlas contra el código de F3 antes de abrir.

## Para el abogado (hallazgos del Rompedor, 01-12, no resueltos en código)

- Stripe (Radar, Link), Printify (escribe al cliente) y Google actúan en parte como responsables propios, no solo
  «por cuenta nuestra». ¿Cómo lo decimos?
- «No te pedimos teléfono»: si Stripe Link está activo en el Dashboard, Link puede pedirlo.
- El aviso interno de venta (`order-email.ts`) manda correo, teléfono y dirección del cliente a nuestro buzón
  (`ORDER_NOTIFY_EMAIL`) vía Hostinger: ¿hace falta describirlo?
- «Encargados en EE. UU.»: el borde de Vercel atiende desde todo el mundo.
- MHMDA: si la excepción de «necesario para el servicio» cubre recoger sin consentimiento aparte (pregunta 2).

## Deliberadamente NO hecho

- Decisión 3 (UE: banner o no medir) sigue esperando al abogado (pregunta 13). El banner se queda como está.
- Términos completos con casilla: después del abogado (arbitraje).
- Sin auditoría de accesibilidad (WCAG) todavía. Riesgo real (cartas ADA en Florida), pero es otro proyecto.
- Membresía, vídeo incrustado y la app del Ciclo reabren esta revisión: no se lanzan sin pasar por aquí.
