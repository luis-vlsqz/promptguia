import './style.css'

const pages = {
  '/': {
    title: 'PromptGuia.es | Directorio de herramientas de inteligencia artificial',
    description: 'Descubre herramientas de inteligencia artificial para crear textos, imágenes, vídeos, audio y mejorar tu productividad.',
    heading: 'Encuentra la herramienta de IA que necesitas',
    intro: 'Explora herramientas de inteligencia artificial generativa, compara sus posibilidades y descubre recursos para aprender a utilizarlas.',
    sections: [
      {
        title: '¿Qué puedes encontrar en PromptGuia?',
        text: 'Hemos organizado distintas herramientas de inteligencia artificial por categorías para que puedas localizar opciones según el tipo de contenido que quieras crear o la tarea que necesites realizar.'
      },
      {
        title: 'Explora las categorías',
        text: 'Consulta nuestro catálogo general o accede directamente a las secciones dedicadas a herramientas gratuitas, servicios online, inteligencia artificial y generación de imágenes.'
      }
    ],
    links: [
      ['/herramientas-ia/', 'Explorar herramientas de IA', 'Consulta el catálogo organizado por categorías.'],
      ['/generador-imagenes-ia/', 'Generadores de imágenes', 'Descubre herramientas para crear imágenes mediante IA.'],
      ['/ia-gratis/', 'Inteligencia artificial gratis', 'Encuentra opciones con planes o modalidades gratuitas.'],
      ['/ia-online/', 'Herramientas de IA online', 'Accede a servicios que puedes utilizar desde el navegador.'],
      ['/inteligencia-artificial/', 'Qué es la inteligencia artificial', 'Conoce sus conceptos y aplicaciones principales.'],
      ['/ia-generativa/', 'Inteligencia artificial generativa', 'Aprende cómo se crea contenido mediante IA.']
    ]
  },

  '/herramientas-ia/': {
    title: 'Herramientas de IA: catálogo por categorías | PromptGuia.es',
    description: 'Explora herramientas de inteligencia artificial para texto, productividad, imágenes, audio y vídeo.',
    heading: 'Catálogo de herramientas de inteligencia artificial',
    intro: 'La inteligencia artificial ofrece herramientas para realizar tareas muy diferentes. En este catálogo encontrarás ejemplos organizados por el tipo de contenido o actividad para la que pueden utilizarse.',
    sections: [
      { title: 'Herramientas para texto', text: 'Permiten generar borradores, resumir documentos, corregir textos, traducir contenido y obtener ayuda para desarrollar ideas. Son útiles para tareas de escritura, estudio y comunicación.' },
      { title: 'Herramientas de productividad', text: 'Ayudan a organizar información, trabajar con documentos, automatizar algunas tareas y facilitar la búsqueda de información.' },
      { title: 'Herramientas para imágenes', text: 'Generan o modifican imágenes a partir de instrucciones escritas, referencias visuales y otros recursos.' },
      { title: 'Herramientas para audio y vídeo', text: 'Permiten generar voces, transcribir audio, crear música, editar grabaciones o producir vídeos mediante inteligencia artificial.' }
    ],
    tools: [
      ['ChatGPT', 'Asistente de IA para redactar, resumir, aprender y resolver consultas.', 'https://chatgpt.com/'],
      ['Gemini', 'Asistente de inteligencia artificial de Google para trabajar con información y generar contenido.', 'https://gemini.google.com/'],
      ['Microsoft Copilot', 'Asistente de IA integrado en el ecosistema de Microsoft.', 'https://copilot.microsoft.com/'],
      ['Canva', 'Plataforma de diseño que incorpora funciones de inteligencia artificial.', 'https://www.canva.com/'],
      ['Adobe Firefly', 'Herramientas de IA generativa para crear y editar contenido visual.', 'https://firefly.adobe.com/'],
      ['ElevenLabs', 'Plataforma especializada en generación de voz y herramientas de audio mediante IA.', 'https://elevenlabs.io/'],
      ['Runway', 'Herramientas de inteligencia artificial orientadas a la creación y edición de vídeo.', 'https://runwayml.com/']
    ]
  },

  '/generador-imagenes-ia/': {
    title: 'Generadores de imágenes con IA | PromptGuia.es',
    description: 'Descubre herramientas de inteligencia artificial para crear imágenes a partir de descripciones y prompts.',
    heading: 'Generadores de imágenes con inteligencia artificial',
    intro: 'Los generadores de imágenes mediante IA permiten transformar una descripción escrita en una imagen. Estas herramientas interpretan instrucciones, conocidas habitualmente como prompts, para producir resultados visuales.',
    sections: [
      { title: '¿Cómo funcionan?', text: 'El usuario describe la imagen que desea obtener. Puede indicar el tema, el estilo, los colores, la composición y otros detalles. La herramienta procesa esa información y genera una propuesta visual.' },
      { title: 'Cómo escribir un buen prompt', text: 'Una instrucción clara suele incluir el sujeto principal, el entorno, el estilo visual, la iluminación y los detalles importantes. Cuanto más concreta sea la descripción, más control tendrá el usuario sobre el resultado.' },
      { title: 'Qué debes tener en cuenta', text: 'Las herramientas pueden diferenciarse por la calidad de sus resultados, las opciones de edición, los formatos disponibles y las condiciones de sus planes. Conviene revisar siempre las condiciones de cada servicio.' }
    ],
    tools: [
      ['Adobe Firefly', 'Generación y edición de imágenes mediante herramientas de IA generativa.', 'https://firefly.adobe.com/'],
      ['Canva', 'Diseño gráfico con funciones para generar y modificar contenido visual.', 'https://www.canva.com/'],
      ['Leonardo AI', 'Plataforma orientada a la generación de imágenes y recursos visuales.', 'https://leonardo.ai/'],
      ['Ideogram', 'Herramienta de generación de imágenes a partir de instrucciones escritas.', 'https://ideogram.ai/']
    ]
  },

  '/ia-gratis/': {
    title: 'Inteligencia artificial gratis: herramientas y opciones | PromptGuia.es',
    description: 'Conoce herramientas de inteligencia artificial que ofrecen modalidades gratuitas y aprende a revisar sus limitaciones.',
    heading: 'Herramientas de inteligencia artificial gratis',
    intro: 'Existen herramientas de inteligencia artificial que permiten empezar a crear contenido sin realizar un pago. Algunas ofrecen un plan gratuito permanente y otras facilitan créditos o pruebas con determinadas limitaciones.',
    sections: [
      { title: 'Qué significa que una herramienta sea gratuita', text: 'No todas las modalidades gratuitas funcionan igual. Algunas limitan el número de consultas, generaciones o créditos disponibles. Otras reservan determinadas funciones para sus planes de pago.' },
      { title: 'Qué debes revisar antes de elegir', text: 'Comprueba los límites de uso, las funciones incluidas, la necesidad de registrarse, las condiciones de privacidad y si los resultados incluyen marcas de agua.' },
      { title: 'Planes gratuitos y planes de pago', text: 'Una modalidad gratuita puede ser suficiente para probar una herramienta o realizar tareas ocasionales. Para un uso más frecuente puede ser necesario comparar las características de los planes disponibles.' }
    ],
    tools: [
      ['ChatGPT', 'Ofrece acceso a un asistente de inteligencia artificial con distintas modalidades de uso.', 'https://chatgpt.com/'],
      ['Gemini', 'Permite utilizar el asistente de IA de Google mediante su plataforma web.', 'https://gemini.google.com/'],
      ['Canva', 'Dispone de una modalidad gratuita y funciones de diseño.', 'https://www.canva.com/'],
      ['Microsoft Copilot', 'Permite acceder a funciones de asistencia mediante inteligencia artificial.', 'https://copilot.microsoft.com/']
    ]
  },

  '/ia-online/': {
    title: 'Inteligencia artificial online: herramientas desde el navegador | PromptGuia.es',
    description: 'Descubre herramientas de IA online que puedes utilizar desde el navegador sin instalar programas.',
    heading: 'Herramientas de inteligencia artificial online',
    intro: 'Las herramientas de inteligencia artificial online permiten realizar tareas desde un navegador web. En muchos casos basta con acceder a su página oficial y crear una cuenta para empezar a utilizarlas.',
    sections: [
      { title: 'Ventajas de utilizar herramientas online', text: 'No suelen requerir una instalación tradicional y permiten acceder al servicio desde distintos dispositivos con conexión a internet. Las actualizaciones y parte del procesamiento se gestionan desde la plataforma.' },
      { title: 'Qué necesitas para utilizarlas', text: 'Normalmente se necesita un navegador actualizado y conexión a internet. Algunas plataformas también requieren crear una cuenta o iniciar sesión.' },
      { title: 'Diferencia entre online y gratuito', text: 'Que una herramienta funcione online no significa que sea gratuita. Una plataforma puede utilizarse desde el navegador y, al mismo tiempo, ofrecer funciones de pago o límites de uso.' }
    ],
    tools: [
      ['ChatGPT', 'Asistente de IA accesible desde su plataforma web.', 'https://chatgpt.com/'],
      ['Gemini', 'Servicio de inteligencia artificial accesible desde el navegador.', 'https://gemini.google.com/'],
      ['Claude', 'Asistente de IA para trabajar con texto, documentos y consultas.', 'https://claude.ai/'],
      ['Perplexity', 'Herramienta de búsqueda y consulta de información asistida por IA.', 'https://www.perplexity.ai/'],
      ['Adobe Firefly', 'Plataforma online para generar y editar contenido visual.', 'https://firefly.adobe.com/']
    ]
  },

  '/inteligencia-artificial/': {
    title: 'Qué es la inteligencia artificial y cómo funciona | PromptGuia.es',
    description: 'Introducción a la inteligencia artificial: concepto, funcionamiento, tipos y aplicaciones habituales.',
    heading: 'Qué es la inteligencia artificial',
    intro: 'La inteligencia artificial (IA) es un campo de la informática que desarrolla sistemas capaces de realizar tareas que normalmente requieren capacidades asociadas a la inteligencia humana, como reconocer patrones, interpretar lenguaje o generar contenido.',
    sections: [
      { title: 'Cómo funciona la inteligencia artificial', text: 'Muchos sistemas de IA utilizan modelos entrenados con grandes cantidades de datos. Durante el entrenamiento, el sistema aprende patrones que después utiliza para generar respuestas, clasificar información o realizar predicciones.' },
      { title: 'Tipos de inteligencia artificial', text: 'Existen diferentes formas de clasificar la IA según su funcionamiento y finalidad. Entre sus aplicaciones se encuentran los sistemas de recomendación, el reconocimiento de imágenes, el procesamiento del lenguaje y la generación de contenido.' },
      { title: 'Aplicaciones en la vida cotidiana', text: 'La inteligencia artificial está presente en asistentes virtuales, buscadores, traductores, sistemas de recomendación, herramientas de accesibilidad y aplicaciones profesionales.' },
      { title: 'Ventajas y limitaciones', text: 'Puede ayudar a ahorrar tiempo y facilitar tareas, pero sus resultados pueden contener errores. Es importante contrastar la información y no compartir datos personales o confidenciales sin revisar las condiciones del servicio.' }
    ]
  },

  '/ia-generativa/': {
    title: 'IA generativa: qué es y para qué se utiliza | PromptGuia.es',
    description: 'Descubre qué es la inteligencia artificial generativa, cómo crea contenido y cómo utilizar instrucciones o prompts.',
    heading: 'Inteligencia artificial generativa',
    intro: 'La inteligencia artificial generativa es una rama de la IA capaz de producir contenido nuevo a partir de instrucciones y patrones aprendidos durante su entrenamiento. Puede generar textos, imágenes, audio, vídeo y otros formatos.',
    sections: [
      { title: 'Qué puede crear la IA generativa', text: 'Según el modelo y la herramienta utilizada, puede producir textos, imágenes, música, voces, vídeos, código y otros contenidos digitales.' },
      { title: 'Qué es un prompt', text: 'Un prompt es la instrucción que se proporciona a una herramienta de IA para indicarle qué resultado se desea obtener. Puede ser una pregunta, una descripción o un conjunto de indicaciones detalladas.' },
      { title: 'Cómo mejorar tus instrucciones', text: 'Es recomendable explicar el objetivo, aportar contexto, especificar el formato deseado y añadir restricciones cuando sean necesarias. Si el resultado no es adecuado, se puede ajustar la instrucción y volver a intentarlo.' },
      { title: 'Uso responsable', text: 'El contenido generado debe revisarse antes de utilizarlo. También conviene comprobar los derechos de uso, respetar la privacidad y evitar presentar como reales imágenes o textos que puedan inducir a error.' }
    ],
    tools: [
      ['ChatGPT', 'Generación y revisión de texto mediante instrucciones.', 'https://chatgpt.com/'],
      ['Adobe Firefly', 'Generación de contenido visual mediante prompts.', 'https://firefly.adobe.com/'],
      ['ElevenLabs', 'Generación de voz y contenido de audio.', 'https://elevenlabs.io/'],
      ['Runway', 'Creación y edición de contenido audiovisual.', 'https://runwayml.com/']
    ]
  },

  '/aviso-legal/': {
    title: 'Aviso legal | PromptGuia.es',
    description: 'Información legal y condiciones generales del sitio web PromptGuia.es.',
    heading: 'Aviso legal',
    intro: 'Esta página recoge información general sobre el sitio web PromptGuia.es. Antes de publicar el proyecto, el titular deberá completar y verificar los datos legales que correspondan.',
    sections: [
      { title: 'Titular del sitio web', text: 'Pendiente de completar: nombre o razón social del titular, NIF u otro dato identificativo cuando corresponda, domicilio y dirección de contacto.' },
      { title: 'Finalidad del sitio', text: 'PromptGuia.es es un proyecto informativo que organiza y presenta herramientas de inteligencia artificial y recursos relacionados. No desarrolla ni controla los servicios externos enlazados.' },
      { title: 'Enlaces externos', text: 'Los enlaces a páginas de terceros dirigen a servicios ajenos a PromptGuia.es. Sus contenidos, condiciones y políticas son responsabilidad de sus respectivos titulares.' },
      { title: 'Responsabilidad', text: 'La información se ofrece con finalidad informativa y puede cambiar. Se recomienda consultar las páginas oficiales de cada herramienta para conocer sus condiciones actualizadas.' }
    ]
  },

  '/politica-privacidad/': {
    title: 'Política de privacidad | PromptGuia.es',
    description: 'Información sobre el tratamiento de datos personales en PromptGuia.es.',
    heading: 'Política de privacidad',
    intro: 'Esta página debe describir cómo se tratan los datos personales de los visitantes. El contenido definitivo dependerá de las funciones que tenga realmente la web y de los servicios externos que se incorporen.',
    sections: [
      { title: 'Responsable del tratamiento', text: 'Pendiente de completar con la identidad y los datos de contacto del responsable del sitio.' },
      { title: 'Datos personales', text: 'Debe indicarse qué datos se recogen, por qué medios se obtienen y con qué finalidad. Si la web no dispone de formularios ni recopila datos directamente, debe explicarse de forma precisa.' },
      { title: 'Derechos de los usuarios', text: 'La información definitiva deberá explicar cómo ejercer los derechos de protección de datos que correspondan y facilitar un medio de contacto válido.' },
      { title: 'Servicios de terceros', text: 'Los enlaces externos pueden dirigir a plataformas con sus propias políticas de privacidad. Se recomienda consultar las condiciones de cada proveedor.' }
    ]
  },

  '/politica-cookies/': {
    title: 'Política de cookies | PromptGuia.es',
    description: 'Información sobre el uso de cookies y tecnologías similares en PromptGuia.es.',
    heading: 'Política de cookies',
    intro: 'La política de cookies debe reflejar las cookies y tecnologías que utiliza realmente el sitio web. No se debe afirmar que se utilizan o no se utilizan determinadas cookies sin comprobarlo.',
    sections: [
      { title: 'Qué son las cookies', text: 'Las cookies son pequeños archivos que algunos sitios web pueden almacenar en el navegador para recordar información o facilitar determinadas funciones.' },
      { title: 'Cookies utilizadas', text: 'Pendiente de comprobar la configuración real de la web y los servicios integrados. Deben identificarse las cookies, su finalidad, duración y titular cuando corresponda.' },
      { title: 'Configuración del navegador', text: 'Los navegadores permiten consultar y gestionar las cookies almacenadas. La forma de hacerlo depende del navegador utilizado.' },
      { title: 'Actualización de la política', text: 'Esta información deberá actualizarse si se incorporan herramientas de análisis, publicidad, vídeos integrados u otros servicios que utilicen cookies.' }
    ]
  }
}

const navigation = [
  ['Inicio', '/'],
  ['Herramientas IA', '/herramientas-ia/'],
  ['Generar imágenes', '/generador-imagenes-ia/'],
  ['IA gratis', '/ia-gratis/'],
  ['IA online', '/ia-online/'],
  ['Inteligencia artificial', '/inteligencia-artificial/'],
  ['IA generativa', '/ia-generativa/']
]

const currentPath = window.location.pathname.replace(/\/?$/, '/') || '/'
const page = pages[currentPath] || pages['/']

document.title = page.title

const descriptionTag = document.querySelector('meta[name="description"]')
if (descriptionTag) descriptionTag.setAttribute('content', page.description)

function renderLinks(links = []) {
  return links.map(([url, title, description]) => `
    <a class="category-card" href="${url}">
      <span class="card-arrow">↗</span>
      <h3>${title}</h3>
      <p>${description}</p>
    </a>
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

document.querySelector('#app').innerHTML = `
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