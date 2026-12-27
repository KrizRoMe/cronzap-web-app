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

export const nav = [
  { href: '#caracteristicas', label: 'Características' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#aplicacion', label: 'La app' },
  { href: '#descargas', label: 'Descargas' },
  { href: '#preguntas', label: 'Preguntas' },
] as const

/**
 * Estado de las descargas. `href: null` significa que todavía no hay una versión
 * publicada: el CTA se dibuja deshabilitado y sin enlace.
 */
export const downloads = [
  {
    id: 'android',
    name: 'Android',
    href: null as string | null,
    note: 'La versión para Android todavía no está publicada.',
  },
  {
    id: 'ios',
    name: 'iOS',
    href: null as string | null,
    note: 'La versión para iOS todavía no está publicada.',
  },
] as const

export const features = [
  {
    title: 'Un envío o una rutina',
    body: 'Eliges la fecha y la hora exactas, o repites el mensaje el día que quieras de cada mes.',
  },
  {
    title: 'Sale desde tu número',
    body: 'Vinculas tu teléfono con WhatsApp y los mensajes se envían desde ese número, no desde uno de empresa.',
  },
  {
    title: 'Tu zona horaria',
    body: 'Cada envío se programa y se ejecuta en tu huso horario, y la app te lo muestra como lo ves en tu reloj.',
  },
  {
    title: 'Cada envío con su fecha',
    body: 'Consulta los próximos envíos y los que ya salieron, con la fecha, la hora y el texto de cada mensaje.',
  },
  {
    title: 'Entrada sin contraseñas',
    body: 'Recibes un código de 6 dígitos en tu correo y entras. La cuenta se crea en tu primer acceso.',
  },
  {
    title: 'Un ritmo prudente',
    body: 'El motor limita los envíos de cada día y las conversaciones nuevas, y reintenta los fallos con esperas progresivas.',
  },
] as const

export const steps = [
  {
    title: 'Entra con tu correo',
    body: 'Escribes tu dirección y te llega un código de 6 dígitos. Sin contraseña: en el primer acceso tu cuenta se crea sola.',
  },
  {
    title: 'Vincula tu número',
    body: 'Cronzap genera un código de 8 caracteres para tu app de mensajería. Si no funciona, puedes vincular con un QR.',
  },
  {
    title: 'Programa y olvídalo',
    body: 'Escribes el mensaje, eliges destinatario, fecha y hora, y decides si se repite. El envío sale solo.',
  },
] as const

export const faq = [
  {
    question: '¿Cronzap es oficial de WhatsApp?',
    answer:
      'No. El envío usa un motor que no está afiliado a WhatsApp, y automatizar una cuenta puede hacer que WhatsApp la restrinja o la bloquee. Por eso el envío es prudente: un destinatario por envío y un límite diario.',
  },
  {
    question: '¿Necesito una cuenta de WhatsApp Business?',
    answer:
      'No. Vinculas tu número personal como dispositivo enlazado de WhatsApp, desde Dispositivos vinculados en tu app de mensajería. El teléfono puede ser el de siempre.',
  },
  {
    question: '¿Puedo mandar fotos o escribir a grupos?',
    answer:
      'Todavía no. Cronzap solo envía mensajes de texto a un número: no hay archivos, ni grupos, ni lectura de lo que te responden.',
  },
  {
    question: '¿Qué pasa si mi cuenta se desconecta?',
    answer:
      'Los envíos que tocan en ese momento se omiten y quedan registrados como omitidos. Cuando la sesión vuelve a estar conectada, los envíos pausados se reanudan.',
  },
  {
    question: '¿Puedo cancelar un envío programado?',
    answer:
      'Sí. En la pestaña Programar deslizas el envío hacia un lado y lo eliminas. Al eliminarlo también se borra su historial.',
  },
  {
    question: '¿En qué zona horaria se programa?',
    answer:
      'En la tuya: la del dispositivo con el que entraste. La app sincroniza ese huso con tu cuenta y los envíos se calculan con él.',
  },
  {
    question: '¿Cuánto tiempo se guarda el historial?',
    answer:
      'El servidor conserva 30 días de historial de ejecuciones de cada envío, con los que salieron y los que se omitieron.',
  },
] as const
