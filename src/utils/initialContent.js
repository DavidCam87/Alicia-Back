export const initialContent = {
  page: "alicia_lao_portfolio",
  hero: {
    title: { id: "hero-title", text: "Alicia Laó" },
    subtitle: { id: "hero-subtitle", text: "Diseñadora Gráfica y Directora de Arte especializada en identidad visual, branding y estrategia digital." },
    heroImage: { id: "hero-image", src: "https://res.cloudinary.com/demo/image/upload/v1613582622/samples/landscapes/girl-mountains.jpg", alt: "Imagen de Alicia Lao" }
  },
  projects: {
    title: { id: "projects-title", text: "Proyectos Destacados" },
    description: { id: "projects-desc", text: "Una selección de trabajos que definen mi enfoque en la claridad, la elegancia y el impacto visual." },
    items: [
      {
        id: "proj-1",
        category: { id: "proj-1-cat", text: "Branding" },
        title: { id: "proj-1-title", text: "Estudio Kōhī" },
        description: { id: "proj-1-desc", text: "Identidad visual completa para una cafetería de especialidad." },
        thumbnailImage: { id: "proj-1-img", src: "https://res.cloudinary.com/demo/image/upload/v1613582602/samples/food/coffee.jpg", alt: "Proyecto Estudio Kohi" },
        galleryImages: []
      },
      {
        id: "proj-2",
        category: { id: "proj-2-cat", text: "Web & UI/UX" },
        title: { id: "proj-2-title", text: "SaaS Inmobiliario" },
        description: { id: "proj-2-desc", text: "Diseño de interfaz y experiencia de usuario para una plataforma B2B." },
        thumbnailImage: { id: "proj-2-img", src: "https://res.cloudinary.com/demo/image/upload/v1613582619/samples/ecommerce/analog-camera.jpg", alt: "Proyecto SaaS" },
        galleryImages: []
      },
      {
        id: "proj-3",
        category: { id: "proj-3-cat", text: "Packaging" },
        title: { id: "proj-3-title", text: "Vinos Naturales" },
        description: { id: "proj-3-desc", text: "Diseño de etiquetas y packaging para una bodega artesanal." },
        thumbnailImage: { id: "proj-3-img", src: "https://res.cloudinary.com/demo/image/upload/v1613582614/samples/food/wine-and-cheese.jpg", alt: "Proyecto Vinos" },
        galleryImages: []
      }
    ]
  },
  about: {
    title: { id: "about-title", text: "Sobre Mí" },
    subtitle: { id: "about-subtitle", text: "Creo en el diseño como una herramienta para resolver problemas y construir conexiones." },
    heading: { id: "about-heading", text: "Soy Alicia Lao Ramos" },
    paragraph1: { id: "about-p1", text: "Con más de 8 años de experiencia, mi trabajo se centra en la intersección de la estrategia y la estética. Me apasiona crear marcas que no solo se ven bien, sino que también comunican un propósito claro y resuenan con su audiencia." },
    paragraph2: { id: "about-p2", text: "Mi proceso es colaborativo y se basa en la investigación. Desde el concepto inicial hasta la ejecución final, trabajo de cerca con mis clientes para asegurar que cada elemento de diseño esté alineado con sus objetivos de negocio. Me especializo en branding, diseño de identidad, dirección de arte y diseño digital (UI/UX)." },
    images: [{ id: "about-image-1", src: "https://res.cloudinary.com/demo/image/upload/v1613582602/samples/people/woman-hand-touching-wall.jpg", alt: "Proceso de diseño" }]
  },
  contact: {
    title: { id: "contact-title", text: "Hablemos" },
    description: { id: "contact-desc", text: "Estoy disponible para nuevos proyectos, colaboraciones o simplemente para una charla sobre diseño." },
    email: { id: "contact-email", text: "hola@alicialao.com" },
    linkedin: { id: "contact-linkedin", text: "linkedin.com/in/alicialao" },
    phone: { id: "contact-phone", text: "+34 600 123 456" }
  },
  footer: {
    copyright: { id: "footer-copyright", text: "© 2025 Alicia Lao Ramos. Todos los derechos reservados." }
  }
};