import { beforeAll, describe, expect, test } from 'bun:test'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

const distDir = path.join(import.meta.dir, '..', 'dist')
const base = '/cronzap-web-app/'

let html = ''

beforeAll(async () => {
  html = await readFile(path.join(distDir, 'index.html'), 'utf8')
})

function valores(atributo: string): string[] {
  return [...html.matchAll(new RegExp(`${atributo}="([^"]*)"`, 'g'))].map((match) => match[1])
}

describe('la landing construida', () => {
  test('tiene las tres secciones que quedan, con su título', () => {
    const secciones = [
      { id: 'inicio', titulo: 'Programa el mensaje. Cronzap lo envía a tiempo.' },
      { id: 'como-funciona', titulo: 'Cómo funciona' },
      { id: 'pie', titulo: null },
    ]

    const encabezados = [...html.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/g)].map((match) =>
      match[1]
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )

    for (const seccion of secciones) {
      expect(html).toContain(`id="${seccion.id}"`)

      if (seccion.titulo) {
        expect(encabezados).toContain(seccion.titulo)
      }
    }

    expect(html).toContain('<footer')
  })

  test('ya no trae las secciones que se quitaron', () => {
    for (const id of ['caracteristicas', 'aplicacion', 'descargas', 'preguntas']) {
      expect(html).not.toContain(`id="${id}"`)
    }

    expect(html).not.toContain('<details')
  })

  test('tiene exactamente un h1', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
  })

  test('declara los metadatos de Open Graph y Twitter', () => {
    for (const propiedad of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) {
      expect(html).toContain(`property="${propiedad}"`)
    }

    expect(html).toContain('property="og:image:width" content="1200"')
    expect(html).toContain('property="og:image:height" content="630"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('name="twitter:image"')
  })

  test('declara el idioma, la URL canónica y el viewport', () => {
    expect(html).toContain('<html lang="es">')
    expect(html).toContain(`rel="canonical" href="https://krizrome.github.io${base}"`)
    expect(html).toContain('name="viewport" content="width=device-width, initial-scale=1"')
    expect(html).toContain('name="theme-color" content="#007a51"')
  })

  test('no usa enlaces vacíos en los CTA de descarga', () => {
    expect(html).not.toContain('href="#"')
    expect(html).not.toContain('href=""')
  })

  test('el CTA de iOS es un enlace a la PWA', () => {
    const enlace = html.match(/<a[^>]*href="https:\/\/app\.whareminder\.com"[^>]*>([\s\S]*?)<\/a>/)

    expect(enlace).not.toBeNull()
    expect(enlace?.[1]).toContain('Usar en iPhone')
  })

  test('el CTA de Android sigue deshabilitado y sin enlace', () => {
    const boton = html.match(/<button[^>]*disabled[^>]*>[\s\S]*?<\/button>/)

    expect(boton).not.toBeNull()
    expect(boton?.[0]).not.toContain('href')
    expect(boton?.[0]).toContain('Próximamente en Android')
  })

  test('explica cómo instalar la PWA en iPhone, solo junto a su CTA', () => {
    const hint = 'Ábrela en Safari y toca Compartir → Añadir a pantalla de inicio.'

    expect(html).toContain(hint)
    expect(html.split(hint)).toHaveLength(2)
  })

  test('sirve todos los assets bajo la ruta base', () => {
    const locales = [...valores('src'), ...valores('href')].filter(
      (url) => !url.startsWith('#') && !url.startsWith('http') && !url.startsWith('mailto:'),
    )

    for (const url of locales) {
      expect(url.startsWith(base)).toBe(true)
    }

    for (const srcset of valores('srcset')) {
      for (const candidate of srcset.split(',')) {
        const url = candidate.trim().split(' ')[0]
        expect(url.startsWith(base)).toBe(true)
      }
    }
  })

  test('no carga scripts ni hojas de estilo sin la ruta base', () => {
    for (const src of valores('src')) {
      expect(src.startsWith(base)).toBe(true)
    }
  })
})
