
import { pages, navigation } from '../src/pages.js'

function renderLinks(links = []) {
  return links.map(([url, title, description]) => `
    <a class="category-card" href="${url}">
      <span class="card-arrow">↗</span>
      <h3>${title}</h3>
      <p>${description}</p>
    </a>
  `).join('')
}

function renderSections(sections = []) {
  return sections.map((section, index) => `
    <section class="text-section">
      <span class="section-number">${String(index + 1).padStart(2, '0')}</span>
      <div>
        <h2>${section.title}</h2>
        <p>${section.text}</p>
      </div>
    </section>
  `).join('')
}

function renderTools(tools = []) {
  if (!tools.length) return ''

  return `
    <section class="content-section">
      <div class="section-heading">
        <span class="eyebrow">CATÁLOGO</span>
        <h2>Herramientas destacadas</h2>
        <p>Ejemplos de plataformas que puedes consultar en sus páginas oficiales.</p>
      </div>
      <div class="tool-grid">
        ${tools.map(([name, text, url]) => `
          <article class="tool-card">
            <div class="tool-icon">${name.charAt(0)}</div>
            <h3>${name}</h3>
            <p>${text}</p>
            <a href="${url}" target="_blank" rel="noopener noreferrer">Visitar página oficial ↗</a>
          </article>
        `).join('')}
      </div>
    </section>
  `
}

function renderPage(page, currentPath) {
  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="/" aria-label="PromptGuia, página de inicio">
          <span class="brand-mark">P</span>
          <span>Prompt<span class="brand-accent">Guia</span><small>.es</small></span>
        </a>
        <nav class="main-nav" aria-label="Navegación principal">
          ${navigation.map(([label, url]) => `
            <a href="${url}" ${url === currentPath ? 'aria-current="page"' : ''}>${label}</a>
          `).join('')}
        </nav>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="hero-inner">
          <span class="eyebrow">EXPLORA · APRENDE · CREA</span>
          <h1>${page.heading}</h1>
          <p>${page.intro}</p>
          <a class="primary-button" href="/herramientas-ia/">Explorar herramientas <span>→</span></a>
        </div>
        <div class="hero-decoration" aria-hidden="true">
          <div class="decoration-card decoration-one">✳</div>
          <div class="decoration-card decoration-two">AI</div>
          <div class="decoration-card decoration-three">✦</div>
        </div>
      </section>

      ${page.links ? `
        <section class="content-section categories-section">
          <div class="section-heading">
            <span class="eyebrow">EMPIEZA POR AQUÍ</span>
            <h2>Explora nuestras categorías</h2>
            <p>Accede a la sección que mejor se adapte a lo que estás buscando.</p>
          </div>
          <div class="category-grid">${renderLinks(page.links)}</div>
        </section>
      ` : ''}

      ${renderSections(page.sections)}
      ${renderTools(page.tools)}

      <section class="bottom-cta">
        <span class="eyebrow">SIGUE EXPLORANDO</span>
        <h2>Encuentra nuevas formas de utilizar la IA</h2>
        <p>Consulta el catálogo y descubre herramientas para diferentes necesidades.</p>
        <a class="primary-button" href="/herramientas-ia/">Ver catálogo completo <span>→</span></a>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <a class="brand footer-brand" href="/">
            <span class="brand-mark">P</span>
            <span>Prompt<span class="brand-accent">Guia</span><small>.es</small></span>
          </a>
          <p class="footer-description">Un directorio para descubrir herramientas de inteligencia artificial y aprender a utilizarlas.</p>
        </div>
        <div class="footer-links">
          <h2>Información legal</h2>
          <a href="/aviso-legal/">Aviso legal</a>
          <a href="/politica-privacidad/">Política de privacidad</a>
          <a href="/politica-cookies/">Política de cookies</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 PromptGuia.es</span>
        <span>Proyecto educativo · Grupo 07</span>
      </div>
    </footer>
  `
}

export function prerenderPlugin() {
  return {
    name: 'promptguia-prerender',

    transformIndexHtml: {
      order: 'post',

      handler(html, context) {
        const currentPath = context.path
  .replace(/index\.html$/, '')
  .replace(/\/?$/, '/') || '/'
        const page = pages[currentPath]

        if (!page) return html

        const content = renderPage(page, currentPath)

        return html
          .replace('<div id="app"></div>', `<div id="app">${content}</div>`)
          .replace(
            /<title>.*?<\/title>/,
            `<title>${page.title}</title>`
          )
          .replace(
            /<meta\s+name="description"[^>]*>/,
            `<meta name="description" content="${page.description}">`
          )
                    .replace(
            '</head>',
            `
            <meta property="og:title" content="${page.title}">
            <meta property="og:description" content="${page.description}">
            <meta property="og:image" content="https://promptguia.vercel.app/img/og-promptguia.png">
            ${currentPath === '/' ? `
            <script type="application/ld+json">
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "PromptGuia.es",
              "url": "https://promptguia.vercel.app/"
            }
            </script>
            ` : ''}
            </head>`
          )
      }
    }
  }
}
