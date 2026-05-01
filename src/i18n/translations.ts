export type Lang = 'es' | 'en'

export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      catalog: 'Catálogo',
      orders: 'Pedidos',
      events: 'Eventos',
      about: 'Nosotros',
      contact: 'Contacto',
    },
    hero: {
      tagline: 'Tortas Personalizadas · Mesas de Postres',
      sub: 'Creaciones artesanales hechas con amor en Barranquilla',
      cta_primary: 'Hacer un Pedido',
      cta_secondary: 'Ver Catálogo',
    },
    catalog: {
      title: 'Nuestras Creaciones',
      subtitle: 'Cada torta es una obra de arte hecha con amor',
      inquire: 'Consultar Precio',
      cards: [
        {
          name: 'Tortas Personalizadas',
          desc: 'Diseños únicos que reflejan tu estilo y personalidad',
          tag: 'Diseño a medida',
        },
        {
          name: 'Mesas de Postres',
          desc: 'Presentaciones completas para eventos inolvidables',
          tag: 'Decoración temática',
        },
        {
          name: 'Tortas para Niños',
          desc: 'Personajes, colores y diversión en cada capa',
          tag: 'Temáticas infantiles',
        },
        {
          name: 'Tortas de Boda',
          desc: 'Elegancia y sofisticación para el día más especial',
          tag: 'Alta repostería',
        },
        {
          name: 'Cupcakes & Mini Postres',
          desc: 'Bocados perfectos para compartir en cualquier celebración',
          tag: 'Individuales',
        },
        {
          name: 'Cajas de Postres',
          desc: 'El regalo perfecto con una selección de nuestras delicias',
          tag: 'Gift boxes',
        },
      ],
    },
    orders: {
      title: 'Cómo Hacer tu Pedido',
      subtitle: 'Un proceso sencillo para una experiencia extraordinaria',
      steps: [
        {
          number: '01',
          title: 'Contáctanos',
          desc: 'Escríbenos por WhatsApp o Instagram con tu idea inicial.',
        },
        {
          number: '02',
          title: 'Cuéntanos tu Visión',
          desc: 'Comparte referencias, colores, sabores y detalles del evento.',
        },
        {
          number: '03',
          title: 'Cotización Personalizada',
          desc: 'Recibirás una propuesta detallada adaptada a tu presupuesto.',
        },
        {
          number: '04',
          title: 'Recibe tu Obra Maestra',
          desc: 'Entregamos con cuidado para que llegue perfecta a tu celebración.',
        },
      ],
      cta: 'Iniciar mi Pedido',
      note: 'Pedidos con mínimo 7 días de anticipación · Barranquilla y alrededores',
    },
    events: {
      title: 'Para Cada Momento Especial',
      subtitle: 'Hacemos realidad la celebración que siempre soñaste',
      categories: [
        { name: 'Baby Showers', icon: '🌸' },
        { name: 'Bodas', icon: '💍' },
        { name: 'Cumpleaños', icon: '🎂' },
        { name: 'Grados', icon: '🎓' },
        { name: 'Bautizos', icon: '✨' },
        { name: 'Corporativos', icon: '🥂' },
      ],
      cta: 'Planear mi Evento',
    },
    about: {
      title: 'Nuestra Historia',
      subtitle: 'Pasión, arte y dulzura desde Barranquilla',
      body1:
        'Dulce Antojo BAQ nació del amor de Valeria Rodriguez por la repostería artesanal y la obsesión por los detalles. Cada creación lleva horas de dedicación, ingredientes de la más alta calidad y un toque personal que la hace única.',
      body2:
        'Desde tortas de celebración hasta mesas de postres completas, nuestro compromiso es hacer que cada evento sea memorable. Somos más que una pastelería — somos el sabor de tus momentos más preciados.',
      values: [
        { title: 'Calidad', desc: 'Ingredientes premium en cada preparación' },
        { title: 'Creatividad', desc: 'Diseños únicos adaptados a tu visión' },
        { title: 'Amor', desc: 'Cada detalle hecho con el corazón' },
      ],
    },
    contact: {
      title: 'Contáctanos',
      subtitle: 'Estamos aquí para hacer realidad tu celebración perfecta',
      form: {
        name: 'Tu nombre',
        email: 'Correo electrónico',
        event: 'Tipo de evento',
        date: 'Fecha del evento',
        message: 'Cuéntanos tu idea...',
        submit: 'Enviar Mensaje',
        success: '¡Mensaje enviado! Te contactaremos pronto.',
      },
      info: {
        whatsapp: 'WhatsApp',
        instagram: 'Instagram',
        email: 'Email',
        location: 'Barranquilla, Colombia',
      },
    },
    footer: {
      tagline: 'Tortas Personalizadas · Mesas de Postres',
      rights: '© 2024 Dulce Antojo BAQ — Valeria Rodriguez. Todos los derechos reservados.',
      location: 'Barranquilla, Colombia',
    },
    whatsapp: {
      message: 'Hola Dulce Antojo! Me gustaría hacer un pedido 🎂',
      tooltip: 'Escríbenos',
    },
  },
  en: {
    nav: {
      home: 'Home',
      catalog: 'Catalog',
      orders: 'Orders',
      events: 'Events',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      tagline: 'Custom Cakes · Dessert Tables',
      sub: 'Artisan creations made with love in Barranquilla',
      cta_primary: 'Place an Order',
      cta_secondary: 'View Catalog',
    },
    catalog: {
      title: 'Our Creations',
      subtitle: 'Each cake is a work of art made with love',
      inquire: 'Inquire Price',
      cards: [
        {
          name: 'Custom Cakes',
          desc: 'Unique designs that reflect your style and personality',
          tag: 'Made to order',
        },
        {
          name: 'Dessert Tables',
          desc: 'Complete presentations for unforgettable events',
          tag: 'Themed décor',
        },
        {
          name: "Kids' Cakes",
          desc: 'Characters, colors and fun in every layer',
          tag: 'Kids themes',
        },
        {
          name: 'Wedding Cakes',
          desc: 'Elegance and sophistication for your most special day',
          tag: 'High pastry art',
        },
        {
          name: 'Cupcakes & Mini Desserts',
          desc: 'Perfect bites to share at any celebration',
          tag: 'Individual',
        },
        {
          name: 'Dessert Boxes',
          desc: 'The perfect gift with a selection of our delights',
          tag: 'Gift boxes',
        },
      ],
    },
    orders: {
      title: 'How to Place Your Order',
      subtitle: 'A simple process for an extraordinary experience',
      steps: [
        {
          number: '01',
          title: 'Contact Us',
          desc: 'Write to us via WhatsApp or Instagram with your initial idea.',
        },
        {
          number: '02',
          title: 'Share Your Vision',
          desc: 'Send references, colors, flavors and event details.',
        },
        {
          number: '03',
          title: 'Personalized Quote',
          desc: "You'll receive a detailed proposal tailored to your budget.",
        },
        {
          number: '04',
          title: 'Receive Your Masterpiece',
          desc: 'We deliver with care so it arrives perfect to your celebration.',
        },
      ],
      cta: 'Start My Order',
      note: 'Orders require at least 7 days in advance · Barranquilla and surroundings',
    },
    events: {
      title: 'For Every Special Moment',
      subtitle: 'We bring to life the celebration you always dreamed of',
      categories: [
        { name: 'Baby Showers', icon: '🌸' },
        { name: 'Weddings', icon: '💍' },
        { name: 'Birthdays', icon: '🎂' },
        { name: 'Graduations', icon: '🎓' },
        { name: 'Baptisms', icon: '✨' },
        { name: 'Corporate', icon: '🥂' },
      ],
      cta: 'Plan My Event',
    },
    about: {
      title: 'Our Story',
      subtitle: 'Passion, art and sweetness from Barranquilla',
      body1:
        "Dulce Antojo BAQ was born from Valeria Rodriguez's love of artisan pastry and obsession with detail. Every creation carries hours of dedication, the highest quality ingredients, and a personal touch that makes it unique.",
      body2:
        'From celebration cakes to complete dessert tables, our commitment is to make every event memorable. We are more than a bakery — we are the flavor of your most precious moments.',
      values: [
        { title: 'Quality', desc: 'Premium ingredients in every preparation' },
        { title: 'Creativity', desc: 'Unique designs adapted to your vision' },
        { title: 'Love', desc: 'Every detail made from the heart' },
      ],
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'We are here to make your perfect celebration a reality',
      form: {
        name: 'Your name',
        email: 'Email address',
        event: 'Event type',
        date: 'Event date',
        message: 'Tell us your idea...',
        submit: 'Send Message',
        success: 'Message sent! We will contact you soon.',
      },
      info: {
        whatsapp: 'WhatsApp',
        instagram: 'Instagram',
        email: 'Email',
        location: 'Barranquilla, Colombia',
      },
    },
    footer: {
      tagline: 'Custom Cakes · Dessert Tables',
      rights: '© 2024 Dulce Antojo BAQ — Valeria Rodriguez. All rights reserved.',
      location: 'Barranquilla, Colombia',
    },
    whatsapp: {
      message: 'Hola Dulce Antojo! Me gustaría hacer un pedido 🎂',
      tooltip: 'Chat with us',
    },
  },
}
