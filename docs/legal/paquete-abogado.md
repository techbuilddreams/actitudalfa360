# Revisión legal: política de privacidad y términos de venta

**Actitud Alfa 360** · marca de Tech Build Dreams LLC (Florida) · preparado el 30-11-2026

Este paquete reúne lo que pide una revisión de privacidad antes de dar una opinión: qué hace el negocio, un mapa de
datos sacado del código (no de la política), el texto vigente, los cambios que ya vamos a hacer y las preguntas que
necesitamos que usted responda. Lo preparó el equipo técnico; no contiene opinión legal propia: donde citamos una ley
es para enmarcar la pregunta, no para responderla.

---

## 1. El negocio, en una página

- **Qué vende:** ropa y accesorios con diseños de la marca, impresos a pedido por **Printify** (imprentas en EE. UU.),
  pagados con **Stripe Checkout** (página alojada por Stripe). Envío **solo dentro de EE. UU.** Precios en USD.
- **Público:** hispanohablantes en EE. UU. Toda la web está **solo en español**.
- **Devoluciones:** no se aceptan por cambio de opinión (cada pieza se imprime a pedido). Reemplazo o reembolso si llega
  dañada, defectuosa o equivocada, avisando en 30 días tras la entrega.
- **Plazos publicados:** producción 2–5 días hábiles + tránsito 3–7 días hábiles.
- **«Reto de 30 días»** (gratuito, aún NO en producción): programa de hábitos por correo. El usuario da su correo y
  zona horaria; cada noche recibe un correo y marca **cuatro casillas sí/no** (uno de los cuatro pilares es «Cuerpo»:
  p. ej. «20 minutos de movimiento»). Calculamos una puntuación. No pedimos peso, medidas, síntomas ni texto libre.
  Solo mayores de 18. Lleva el aviso «no sustituye el consejo médico».
- **Medición:** Google Analytics 4, sin anuncios (Google Signals y personalización apagadas). Banner de consentimiento
  solo para EEE / Reino Unido / Suiza; en EE. UU. se mide sin banner salvo que el navegador envíe **Global Privacy
  Control**, que respetamos en todas partes.
- **Sin anuncios pagados**, sin píxel de Meta, sin vídeo incrustado, sin venta de datos.
- **Tamaño:** arranque; muy por debajo de cualquier umbral de ingresos (< 1.000 clientes).
- **Futuro (no está construido, solo para que sepa hacia dónde vamos):** una membresía de pago mensual ($12) y una
  posible app con seguimiento de ciclo para parejas. Cada uno reabrirá esta revisión.

**Estado:** nada de este código está en producción todavía. La publicación está bloqueada hasta que el reto (F3)
esté terminado. Queremos la revisión **antes** de publicar.

---

## 2. Mapa de datos (sacado del código)

| Dato | Para qué | Quién lo recibe (encargados) | Dónde se guarda / cuánto | Estado |
|---|---|---|---|---|
| Nombre, correo, dirección de envío | Cobrar, imprimir, enviar, confirmar | Stripe (lo recoge), Printify (recibe nombre, dirección **y correo**; nos manda el rastreo al cliente), Supabase (base de datos), Vercel (alojamiento), Hostinger (servidor de correo que envía la confirmación) | Base de datos `orders` y Stripe. **Sin plazo de borrado definido** | Vivo al publicar |
| Teléfono | Ninguno (el pago no lo pide) | Si Stripe lo devolviera: Printify y el aviso interno de venta | `orders.phone`, normalmente vacío | Latente |
| Datos de la tarjeta | Cobro | Solo Stripe; nunca los vemos | Stripe | Vivo |
| Pedido (artículos, importes, nº de pedido) | Cumplimiento, soporte, contabilidad | Supabase, Printify, Stripe | `orders`; sin plazo | Vivo |
| Cookies `_ga`, `_ga_…`; IP, navegador, dispositivo | Medición de uso (GA4) | Google | Google (retención configurada a 14 meses en su consola) | Con permiso (UE) / salvo GPC (EE. UU.) |
| Eventos: páginas vistas, producto visto, inicio de pago, alta en el reto (solo «alguien se apuntó») | Medición | Google | Google | Ídem |
| Compra (nº de pedido, artículos, importe, identificador de visita) | Medir ventas | Google, enviado desde nuestro servidor | Google; el identificador también en los metadatos del pago en Stripe | Solo si esa visita se midió |
| Parámetros de campaña `utm_*` (sin correos) | Saber qué campañas venden | Stripe (metadatos), base de datos | Navegador hasta 90 días; con el pedido sin plazo | Solo si esa visita se midió |
| Cookie `aa_consent` | Recordar la elección del banner | Nadie | Navegador, 180 días | Vivo |
| IP (memoria, 60 s) | Límite de peticiones contra abuso | Nadie | Memoria; no se guarda | Vivo |
| IP y URL en registros de acceso | Operación | Vercel | Vercel (retención de Vercel) | Vivo |
| Correo, zona horaria, nivel, 4 casillas diarias, interés en la membresía | Reto | Resend (envío), Supabase, Vercel | Mientras participe; casillas borradas 30 días tras la baja; correo en lista de bajas | **F3, no construido** |

Detalle con archivo y línea de cada flujo: lo mantiene el equipo técnico y está disponible si lo necesita.

---

## 3. Lo que ya decidimos cambiar (no necesitamos su permiso, sí su revisión del texto final)

Nuestra propia auditoría encontró frases que el código no cumple o que callan algo. Las vamos a corregir antes de
publicar; le enviaremos el texto nuevo.

1. **«Compartimos tu nombre y dirección únicamente con nuestro socio de impresión y la compañía de envío»** es
   incompleta: Stripe, Supabase, Vercel y el servidor de correo también los procesan, y Printify recibe además el
   correo. Pasará a una lista completa de datos y de encargados, por categoría y por nombre.
2. **«Solo pedimos nombre, correo y dirección»** contradice la sección de medición (IP, cookies, UTM). Habrá una sola
   lista de qué recogemos.
3. **Plazo de conservación de pedidos:** hoy no existe. Fijaremos uno (propuesta: el que exija la conservación fiscal;
   ver pregunta 7).
4. **Fecha de vigencia exacta** y una sección **«Cambios a esta política»** (hoy dice «Actualizado: noviembre 2026»).
5. **Do Not Track:** diremos que no respondemos a DNT y sí a Global Privacy Control, y que Google Analytics recoge
   datos de navegación.
6. **Derechos:** añadir «corregir» a ver/borrar.
7. Ya corregido en el código (30-11-2026): un correo metido en un enlace de campaña podía llegar a Google en la URL.
8. **No publicar la sección de medición** hasta que la consola de Google Analytics esté configurada como dice el texto
   (retención 14 meses, sin Signals, sin compartir datos, medición mejorada apagada).
9. **Decidido el 01-12-2026 (ya hecho en el código):** las páginas del reto no envían nada a Google Analytics, ni la
   visita ni el alta (pregunta 3); hay una política de datos de salud separada en `/privacidad-salud`, enlazada desde el
   pie de todas las páginas, también la de inicio (pregunta 4); y el aviso «sin devoluciones por cambio de opinión» se
   ve junto al botón de pagar de Stripe (pregunta 9).
10. **Conservación de pedidos:** el texto nuevo propone un techo de 7 años. Lo ajustaremos a su respuesta (pregunta 7).

---

## 4. Preguntas para usted (por prioridad)

**Datos de salud — Washington My Health My Data Act (RCW 19.373)**

1. ¿Las cuatro casillas diarias de hábitos (p. ej. «20 minutos de movimiento: sí/no»), o **la mera inscripción** en un
   reto de hábitos, son *consumer health data* según RCW 19.373.010(8)? Dos lecturas nos preocupan: «medición de
   funciones corporales» y «servicios de atención de salud» definidos como lo que ayuda a «mejorar» la salud.
2. Si lo son: ¿basta la excepción de «necesario para el servicio que el consumidor pidió» para recogerlas, o hace falta
   un consentimiento explícito al inscribirse? ¿Y el aviso de la membresía (casilla opcional) necesita un texto de
   consentimiento propio?
3. ¿Medir con Google Analytics la visita a la página del reto o el alta (con IP y cookie) es «compartir» datos de
   salud? ¿Puede Google ser un *processor* válido con sus términos de GA4? **Nuestra propuesta técnica:** no enviar a
   Google nada de las páginas del reto. ¿Lo considera suficiente?
4. ¿La política de datos de salud debe ser una página **separada** enlazada desde la página de inicio (y sin contenido
   que la ley no exija)? Si sí, la haremos.
5. ¿Conservar el correo en una lista de bajas después de una solicitud de borrado choca con el derecho de borrado?

**Comercio y términos**

6. ¿Arbitraje individual con renuncia a demanda colectiva, sí o no, para una LLC de este tamaño (riesgo de arbitraje
   masivo)? Si sí: proveedor, reglas y excepción de reclamaciones pequeñas. Proponemos aceptar los términos con casilla
   en Stripe Checkout (`consent_collection.terms_of_service`) y en el alta del reto.
7. ¿Cuánto tiempo debemos conservar los pedidos (nombre, dirección, correo) por obligaciones fiscales de Florida/EE.
   UU.? ¿Cómo lo conciliamos con las solicitudes de borrado?
8. Nuestra promesa de reemplazo o reembolso por defecto, ¿es una «garantía escrita» según Magnuson-Moss? ¿Qué podemos
   limitar entonces?
9. Devoluciones: ¿Fla. Stat. 501.142 (aviso de «no refund» en el punto de venta) aplica a una tienda online, y lo
   impreso a pedido cuenta como *custom-made*? ¿Hace falta mostrarlo en el pago por NY GBL §218-a o CA Civ. Code 1723?
   **Propuesta:** una línea visible en el pago, además de la política.
10. Reto: ¿basta el aviso médico actual o conviene una asunción de riesgo aceptada con casilla? ¿Es exigible en español?
11. Regla de la FTC sobre pedidos por correo (16 CFR 435): con «producción 2–5 días hábiles» publicada, ¿qué plazo
    estamos prometiendo exactamente y qué aviso de retraso necesitamos si Printify se pasa?

**Medición**

12. En EE. UU. medimos sin banner (solo respetamos GPC). Frente a CIPA §631 (California) y la FSCA de Florida
    (consentimiento de todas las partes), ¿basta el aviso en la política, o recomienda banner/consentimiento también
    en California y Florida?
13. Para visitantes de la UE: no vendemos ni enviamos allí. ¿Nos recomienda mantener GA4 con banner (y añadir base
    legal y derecho a reclamar), o simplemente no medir en el EEE/RU/CH?

**Forma**

14. Cambios futuros de la política: ¿qué cambios exigen consentimiento nuevo y no solo aviso?
15. Si un día hay versión en inglés: ¿cláusula de idioma que prevalece?

---

## 5. Lo que necesitamos de vuelta

- Respuesta a las preguntas de la §4 (basta con sí/no y una frase por pregunta).
- Revisión del texto nuevo de la política y de unos Términos completos (se los enviamos tras sus respuestas).
- Si alguna de nuestras «decisiones» de la §3 le parece insuficiente, dígalo.

---

## Anexo A: texto ANTERIOR de /politicas (borrador, no publicado)

> El texto nuevo, que ya incorpora la §3, está en `/politicas` y `/privacidad-salud` (anexo B). Este queda para
> comparar.

**Envíos.** Cada producto se imprime a pedido en EE. UU. La producción toma 2–5 días hábiles y la entrega 3–7 días
hábiles más. [Costo de envío por pedido], se muestra antes de pagar. Por ahora enviamos solo dentro de Estados Unidos.
Cuando tu pedido salga, recibirás el número de rastreo por correo.

**Devoluciones y cambios.** Como cada pieza se hace especialmente para ti, no aceptamos devoluciones por cambio de
opinión. Si tu producto llega dañado, defectuoso o equivocado, escríbenos dentro de los 30 días siguientes a la entrega
con una foto y tu número de pedido, y te enviamos un reemplazo o te devolvemos el dinero sin costo para ti.

**Privacidad.** Solo pedimos los datos necesarios para procesar y enviar tu pedido: nombre, correo y dirección de envío.
Los pagos los procesa Stripe; nunca vemos ni guardamos los datos de tu tarjeta. Compartimos tu nombre y dirección
únicamente con nuestro socio de impresión y la compañía de envío para entregar tu pedido. No vendemos tus datos. Para
pedir que borremos tu información, escríbenos.

**La lista del reto.**
- Qué guardamos: tu correo, tu zona horaria, tu nivel (Base o Estándar), las cuatro casillas que marcas cada noche y,
  si lo pediste, que te avisemos de la membresía. Nada más: no guardamos peso, medidas ni síntomas. La promesa de cada
  mañana la escribes para ti; no la guardamos.
- Para qué: mandarte el registro de cada noche a tu hora y calcular tu puntuación. Y, solo si lo marcaste, avisarte
  cuando abra la membresía.
- Tus casillas no se usan para anuncios, no se envían a herramientas de medición y no se venden ni se comparten.
- Quién lo procesa, por cuenta nuestra y solo para el reto: Resend (envía los correos), Supabase (guarda los datos) y
  Vercel (aloja la web), en EE. UU.
- Te das de baja con un clic desde cualquier correo. Al darte de baja borramos tus casillas en 30 días; guardamos solo
  tu correo en una lista de bajas, para no volver a escribirte.
- El reto es para mayores de 18 años.
- Para ver o borrar tus datos, escribe a hola@actitudalfa360.com. Respondemos en 30 días.

**Qué medimos y por qué.**
- Usamos Google Analytics 4 para saber qué páginas sirven y dónde se traba la gente: las páginas que visitas, los
  productos que ves, cuándo empiezas a pagar, cuándo compras y cuándo te apuntas al reto. Con eso decidimos qué
  mejorar. Para contar visitas, Google Analytics pone sus cookies (_ga) y recibe tu dirección IP, tu navegador y tu
  dispositivo.
- Cuando compras, y solo si medimos tu visita, nuestro servidor le avisa a Google Analytics: el número de pedido, los
  productos, el importe y los identificadores de tu visita (de las cookies _ga y _ga_…). Esos identificadores viajan
  con tu pago por Stripe y quedan en su registro del pago. Nunca tu nombre, correo, teléfono ni dirección. Si no
  medimos tu visita, Google no se entera de tu compra.
- Si llegaste por un enlace de campaña (los parámetros utm_ de la dirección), lo recordamos en tu navegador hasta 90
  días y lo guardamos con tu pedido (y en el registro del pago en Stripe), para saber qué campañas traen ventas. Si el
  enlace trae un correo, lo descartamos. Solo si medimos tu visita; si retiras el permiso, se borra de tu navegador.
- Lo que no medimos: no enviamos tu correo, ni las casillas del reto, ni nada de tu salud. Cuando te apuntas al reto,
  Google solo sabe que alguien se apuntó.
- No usamos anuncios: Google Signals y la personalización de anuncios están apagadas, y estos datos no se comparten
  para publicidad.
- Google borra los datos de cada visita a los 14 meses; solo quedan totales sin datos personales.
- Cómo decir no: si tu navegador envía la señal Global Privacy Control, no medimos nada. En la Unión Europea, el Reino
  Unido y Suiza no medimos hasta que aceptas, y puedes cambiar de idea cuando quieras en «Preferencias de cookies», al
  pie de cada página. Tu elección se guarda en una cookie propia durante 6 meses; después te volvemos a preguntar.

**Términos.** Actitud Alfa 360 es una marca de Tech Build Dreams LLC (Florida, EE. UU.). Los precios están en dólares
estadounidenses y pueden cambiar sin aviso; el precio que pagas es el que ves al confirmar. Los colores pueden variar
ligeramente entre la pantalla y el producto impreso. El nombre, el sello y los diseños de Actitud Alfa 360 son
propiedad de la marca.

**Contacto.** hola@actitudalfa360.com · 2125 Biscayne Blvd, Ste 204, Miami, FL 33137

## Anexo B: texto NUEVO (01-12-2026, aún no publicado)

Generado desde `src/content/copy.json`; la fuente de verdad es el código. Envíos, devoluciones y términos no cambian (anexo A).

### /politicas — Privacidad

*Vigente desde el 1 de diciembre de 2026*

Responsable de tus datos: Tech Build Dreams LLC, dueña de la marca Actitud Alfa 360, 2125 Biscayne Blvd, Ste 204, Miami, FL 33137, United States. Para cualquier pregunta sobre esta política: hola@actitudalfa360.com.

**Qué datos recogemos.**

- Cuando compras: tu nombre, tu correo y tu dirección de envío, que escribes en la página de pago de Stripe, y lo que pides (artículos, importes y número de pedido). No te pedimos teléfono.
- Los datos de tu tarjeta los recoge Stripe; nunca los vemos ni los guardamos.
- Si te apuntas al reto: tu correo, tu zona horaria, tu nivel y lo que marcas cada noche (ver «La lista del reto», más abajo).
- Si medimos tu visita: las cookies de Google Analytics, tu dirección IP, tu navegador y tu dispositivo, las páginas y productos que ves, y los parámetros de campaña (utm_) del enlace por el que llegaste (ver «Qué medimos y por qué»).
- En toda visita, para que la web funcione: tu dirección IP y la página que pides quedan en los registros de Vercel, que aloja la web. Además usamos tu IP solo en memoria, sin guardarla en disco ni en la base de datos, para frenar abusos.
- En la Unión Europea, el Reino Unido y Suiza: una cookie propia (aa_consent) que recuerda si aceptaste o rechazaste la medición.

**Para qué los usamos.**

- Cobrar, imprimir y enviar tu pedido, mandarte la confirmación y el número de rastreo, y atender tus reclamos.
- Cumplir nuestras obligaciones fiscales y contables.
- Si medimos tu visita: saber qué páginas sirven y qué campañas traen ventas.
- Mantener la web en marcha y protegerla de abusos.
- No vendemos tus datos, no los usamos para anuncios y no los compartimos para publicidad.

**Con quién los compartimos.**

- Stripe cobra el pago. Recibe tu nombre, tu correo, tu dirección de envío, los datos de tu tarjeta y lo que pides; y, si medimos tu visita, los identificadores de la visita y de la campaña.
- Printify y sus imprentas imprimen y envían tu pedido. Reciben tu nombre, tu dirección, tu correo y lo que pediste, y dan a la compañía de transporte lo necesario para entregarlo. Printify te manda el número de rastreo.
- Supabase guarda los pedidos en nuestra base de datos.
- Vercel aloja la web: cada visita pasa por sus servidores.
- Hostinger es el servidor de correo con el que te mandamos la confirmación del pedido.
- Google recibe los datos de medición, solo si medimos tu visita.
- Resend envía los correos del reto.
- Fuera de eso, solo daríamos tus datos si una ley o una orden judicial nos obliga.

**Cuánto los guardamos.**

- Pedidos: mientras los necesitemos para atender reclamos y cumplir las obligaciones fiscales y contables, y como máximo 7 años desde la compra; después los borramos. Stripe conserva su propio registro del pago según sus obligaciones.
- Medición: Google borra los datos de cada visita a los 14 meses.
- Campaña por la que llegaste: hasta 90 días en tu navegador; con tu pedido, lo que dure el pedido.
- Tu elección sobre la medición (aa_consent): 6 meses en tu navegador.
- Registros de acceso: los plazos de Vercel. La IP que usamos contra abusos: solo en memoria, hasta que el servidor se reinicia.
- Datos del reto: ver su política, más abajo.

**Tus derechos.** Puedes pedirnos ver los datos que tenemos de ti, corregirlos o borrarlos. Escríbenos a hola@actitudalfa360.com desde el correo con el que compraste o te apuntaste, para saber que eres tú. Respondemos en 30 días. Si borramos tus datos, guardamos solo lo que la ley nos obligue a conservar (por ejemplo, el registro fiscal de una compra) y te decimos qué. Pedirlo no cambia cómo te tratamos.

**Global Privacy Control y Do Not Track.** Si tu navegador envía la señal Global Privacy Control, no medimos tu visita, estés donde estés. No respondemos a la señal Do Not Track (DNT): no hay acuerdo sobre qué debe hacerse con ella. Si no quieres que te midamos, usa Global Privacy Control o, en la Unión Europea, el Reino Unido y Suiza, pulsa «Rechazar». Aparte de Google Analytics, y solo si medimos tu visita, no dejamos que otras empresas recojan datos de lo que haces en esta web.

**Menores.** Esta web no está dirigida a menores de 13 años y no recogemos sus datos a sabiendas. Si crees que un menor nos dio datos, escríbenos y los borramos. El reto es solo para mayores de 18 años.

**La lista del reto.** Los datos del reto (tu correo, tu zona horaria, tu nivel y lo que marcas cada noche) tienen su propia política: Política de privacidad de datos de salud del consumidor (`/privacidad-salud`).

**Qué medimos y por qué.**

- Usamos Google Analytics 4 para saber qué páginas sirven y dónde se traba la gente: las páginas que visitas, los productos que ves, cuándo empiezas a pagar y cuándo compras. Con eso decidimos qué mejorar. Para contar visitas, Google Analytics pone sus cookies (_ga) y recibe tu dirección IP, tu navegador y tu dispositivo.
- Cuando compras, y solo si medimos tu visita, nuestro servidor le avisa a Google Analytics: el número de pedido, los productos, el importe y los identificadores de tu visita (de las cookies _ga y _ga_…). Esos identificadores viajan con tu pago por Stripe y quedan en su registro del pago. Nunca tu nombre, correo, teléfono ni dirección. Si no medimos tu visita, Google no se entera de tu compra.
- Si llegaste por un enlace de campaña (los parámetros utm_ de la dirección), lo recordamos en tu navegador hasta 90 días y lo guardamos con tu pedido (y en el registro del pago en Stripe), para saber qué campañas traen ventas. Si el enlace trae un correo, lo descartamos. Solo si medimos tu visita; si retiras el permiso, se borra de tu navegador.
- Lo que no medimos: no enviamos tu correo, ni las casillas del reto, ni nada de tu salud. En las páginas del reto no medimos nada: ni la visita ni el alta. Desde allí no se envía nada a Google Analytics.
- No usamos anuncios: Google Signals y la personalización de anuncios están apagadas, y estos datos no se comparten para publicidad.
- Google borra los datos de cada visita a los 14 meses; solo quedan totales sin datos personales.
- Cómo decir no: si tu navegador envía la señal Global Privacy Control, no medimos nada. En la Unión Europea, el Reino Unido y Suiza no medimos hasta que aceptas, y puedes cambiar de idea cuando quieras en «Preferencias de cookies», al pie de cada página. Tu elección se guarda en una cookie propia durante 6 meses; después te volvemos a preguntar.

**Cambios a esta política.** Si cambiamos esta política, publicamos aquí la versión nueva con su fecha de vigencia. Si el cambio afecta de forma importante a cómo usamos datos que ya tenemos, te avisamos por correo antes de aplicarlo, si tenemos tu correo, y te pedimos permiso cuando la ley lo exija.

**Junto al botón de pagar (Stripe Checkout):** Cada pieza se imprime a pedido: no aceptamos devoluciones por cambio de opinión. Si llega dañado, defectuoso o equivocado, escríbenos dentro de los 30 días siguientes a la entrega y te enviamos un reemplazo o te devolvemos el dinero.

### /privacidad-salud — Política de privacidad de datos de salud del consumidor

*Vigente desde el 1 de diciembre de 2026*

Algunas leyes de EE. UU., como la My Health My Data Act del estado de Washington, pueden considerar datos de salud lo que marcas en el reto de 30 días. Esta política explica qué hacemos con esos datos. Responsable: Tech Build Dreams LLC, dueña de la marca Actitud Alfa 360, 2125 Biscayne Blvd, Ste 204, Miami, FL 33137, United States.

**Qué datos recogemos y para qué.**

- Qué guardamos: tu correo, tu zona horaria, tu nivel (Base o Estándar), las cuatro casillas que marcas cada noche (sí o no) y, si lo pediste, que te avisemos de la membresía.
- Nada más: no guardamos peso, medidas ni síntomas. Como en toda la web, al apuntarte tu dirección IP y la página quedan en los registros de Vercel, que aloja la web. La promesa de cada mañana la escribes para ti; no la guardamos.
- Para qué: mandarte el registro de cada noche a tu hora y calcular tu puntuación. Y, solo si lo marcaste, avisarte cuando abra la membresía. Para nada más.

**De dónde salen.**

- Solo de ti: lo que escribes al apuntarte y lo que marcas cada noche. No los compramos ni los pedimos a nadie.

**Con quién los compartimos.**

- No los vendemos ni los compartimos con nadie. No tenemos empresas filiales.
- Los tratan, por cuenta nuestra y solo para el reto, estos encargados en EE. UU.: Resend (envía los correos), Supabase (guarda los datos) y Vercel (aloja la web).
- No se usan para anuncios ni van a herramientas de medición: desde las páginas del reto no se envía nada a Google Analytics.
- Solo los daríamos si una ley o una orden judicial nos obliga.

**Cuánto los guardamos.**

- Mientras participes en el reto.
- Te das de baja con un clic desde cualquier correo. Al darte de baja borramos tus casillas en 30 días; guardamos solo tu correo en una lista de bajas, para no volver a escribirte.

**Tus derechos y cómo ejercerlos.**

- Confirmar si tenemos datos tuyos del reto y verlos, junto con la lista de quién los ha recibido.
- Borrarlos. Se lo pedimos también a los encargados de arriba; lo que quede en copias de seguridad se borra en un máximo de 6 meses.
- Retirar tu permiso: date de baja desde cualquier correo.
- Para cualquiera de estos, escribe a hola@actitudalfa360.com desde el correo con el que te apuntaste. Respondemos en 30 días.
- Si rechazamos tu solicitud, puedes apelar respondiendo a ese correo. Te contestamos por escrito en 45 días, con el motivo. Si mantenemos el rechazo, puedes reclamar ante el Fiscal General de Washington (atg.wa.gov).

El reto es para mayores de 18 años. Lo demás (compras, medición de la web) está en nuestra política general (`/politicas`).
