/**
 * Contenido y enlaces del sitio.
 *
 * Los enlaces de descarga viven aquí: cuando la app se publique en una tienda, basta con
 * poner la URL en `href` y el CTA pasa de estar deshabilitado a enlazar la tienda.
 */

export const site = {
  name: 'Cronzap',
  title: 'Cronzap — Programa los envíos de WhatsApp a tiempo',
  description:
    'Cronzap es la app para programar y automatizar el envío de mensajes de WhatsApp: eliges destinatario, fecha y hora, y el mensaje sale solo.',
  themeColor: '#007a51',
  locale: 'es_ES',
  ogImage: 'og.png',
} as const

/**
 * Estado de las descargas. `href: null` significa que todavía no hay una versión
 * publicada: el CTA se dibuja deshabilitado y sin enlace. `label` es el texto del
 * CTA y `hint` la línea de ayuda que se muestra solo junto a ese botón.
 */
export const downloads = [
  {
    id: 'ios',
    label: 'Usar en iPhone',
    href: 'https://app.whareminder.com' as string | null,
    hint: 'Ábrela en Safari y toca Compartir → Añadir a pantalla de inicio.' as string | null,
  },
  {
    id: 'android',
    label: 'Próximamente en Android',
    href: null as string | null,
    hint: null as string | null,
  },
] as const

export const steps = [
  {
    title: 'Entra con tu correo',
    body: 'Te llega un código de 6 dígitos y entras. Sin contraseñas.',
  },
  {
    title: 'Vincula tu número',
    body: 'Un código de 8 caracteres o un QR, en tu app de mensajería.',
  },
  {
    title: 'Programa el envío',
    body: 'Eliges destinatario, fecha y hora. Sale solo, y se repite cada mes si quieres.',
  },
] as const
