// Content that WordPress stored in menus and posts.

import { parseHtmlPage } from '../utils/parseHtmlPage'

export const mainMenu = [
  { label: 'Portfolio', href: '/' },
  { label: 'Design process', href: '/design-process/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact-me/' },
]

export const socialMenu = [
  { label: 'Github', href: 'https://github.com/puravariedad' },
  { label: 'Linkedin', href: 'https://www.linkedin.com/in/juandiegocalero/' },
  { label: 'Pixelfed', href: 'https://picto.anartist.org/puravariedad' },
]

// Every file in src/projects/*.html is one project. Its <title> and <meta> tags in the
// head of the file define the card on the portfolio:
//   description, thumbnail (file in src/assets/img), active (true / false) and order (1 = first).
//   thumbnail-width and thumbnail-height are optional: they are the real pixel size of the
//   thumbnail and default to 709 x 500. Only set them when the image has another size.
// Only projects with active = true are shown on the site.
const THUMBNAIL_SIZE = { width: 709, height: 500 }

const files = import.meta.glob('../projects/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export const projects = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.html$/, '')
    const { title, meta } = parseHtmlPage(raw)
    return {
      title,
      description: meta('description'),
      slug,
      href: `/${slug}/`,
      image: meta('thumbnail'),
      width: Number(meta('thumbnail-width')) || THUMBNAIL_SIZE.width,
      height: Number(meta('thumbnail-height')) || THUMBNAIL_SIZE.height,
      active: meta('active') === 'true',
      order: Number(meta('order')) || 999,
    }
  })
  .filter((project) => project.active)
  .sort((a, b) => a.order - b.order)
