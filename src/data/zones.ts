export type Zone = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  points: string[];
  nearby: string[];
};

export const zones: Zone[] = [
  {
    slug: "diseno-web-madrid",
    name: "Madrid",
    title: "Diseño de páginas web en Madrid",
    description:
      "Diseño web y mantenimiento para negocios de Madrid. Web rápida en el móvil, contacto por Gmail o LinkedIn y revisiones periódicas.",
    intro:
      "Si tienes un negocio en Madrid y quieres que te pidan cita, presupuesto o una visita, la web tiene que cargar rápido, verse bien en el móvil y dejar claro cómo contactarte. Trabajo de forma directa, sin intermediarios.",
    points: [
      "Webs para autónomos, comercios, clínicas, talleres y estudios profesionales.",
      "Textos claros, botón de WhatsApp y ficha de Google enlazada.",
      "Mantenimiento mensual: copias, actualizaciones, SSL y pequeños cambios.",
    ],
    nearby: ["Fuenlabrada", "Getafe", "Leganés", "Móstoles", "Alcorcón", "Parla"],
  },
  {
    slug: "diseno-web-fuenlabrada",
    name: "Fuenlabrada",
    title: "Diseño de páginas web en Fuenlabrada",
    description:
      "Páginas web para negocios de Fuenlabrada: centro, barrios y polígonos. Diseño, publicación y mantenimiento.",
    intro:
      "En Fuenlabrada conviven comercio de barrio, talleres y empresas de polígono. Una web propia ayuda a que te encuentren cuando alguien busca cerca, y a que te escriban sin tener que llamar.",
    points: [
      "Webs para talleres, comercios, hostelería y servicios del municipio.",
      "Cobertura de Cobo Calleja, Loranca, El Naranjo y el centro.",
      "Puedes pedir presupuesto por Gmail o LinkedIn y lo vemos juntos.",
    ],
    nearby: ["Humanes", "Parla", "Leganés", "Getafe", "Móstoles"],
  },
  {
    slug: "diseno-web-getafe",
    name: "Getafe",
    title: "Diseño de páginas web en Getafe",
    description:
      "Diseño web y mantenimiento para empresas y autónomos de Getafe. Webs rápidas, claras y fáciles de contactar.",
    intro:
      "Getafe mezcla industria, comercio y servicios. Si tu web tarda en el móvil o no explica qué haces, pierdes consultas. Te dejo una página lista para captar contactos y un plan de mantenimiento si quieres olvidarte de lo técnico.",
    points: [
      "Webs corporativas y landings para servicios locales.",
      "Revisión de velocidad, HTTPS y datos de contacto visibles.",
      "Mantenimiento para que la web no se quede abandonada.",
    ],
    nearby: ["Madrid", "Leganés", "Pinto", "Fuenlabrada"],
  },
  {
    slug: "diseno-web-leganes",
    name: "Leganés",
    title: "Diseño de páginas web en Leganés",
    description:
      "Páginas web para negocios de Leganés. Diseño, SEO local básico y mantenimiento mensual.",
    intro:
      "Un negocio de Leganés compite con muchos más en pocos kilómetros. Una web clara, con tus servicios, fotos reales y un botón para escribirte, marca la diferencia cuando alguien compara opciones.",
    points: [
      "Webs para comercio, reformas, estética, academias y profesionales.",
      "Formulario o WhatsApp, según cómo prefieras recibir clientes.",
      "Mantenimiento con copias de seguridad y actualizaciones.",
    ],
    nearby: ["Madrid", "Getafe", "Alcorcón", "Fuenlabrada"],
  },
  {
    slug: "diseno-web-mostoles",
    name: "Móstoles",
    title: "Diseño de páginas web en Móstoles",
    description:
      "Diseño de páginas web en Móstoles para pymes y autónomos. Publicación, contacto por Gmail o LinkedIn y mantenimiento.",
    intro:
      "Si en Móstoles te encuentran por Google o por recomendación, la web tiene que confirmar que eres de fiar: servicios, zona, horario y una forma rápida de escribirte.",
    points: [
      "Landings y webs de varias secciones para negocios locales.",
      "Adaptada al móvil, que es desde donde busca la mayoría.",
      "Planes de mantenimiento sin permanencia.",
    ],
    nearby: ["Alcorcón", "Fuenlabrada", "Villaviciosa de Odón", "Madrid"],
  },
  {
    slug: "diseno-web-alcorcon",
    name: "Alcorcón",
    title: "Diseño de páginas web en Alcorcón",
    description:
      "Páginas web y mantenimiento para negocios de Alcorcón. Diseño claro, carga rápida y contacto directo.",
    intro:
      "En Alcorcón muchos clientes llegan desde el móvil, comparan y escriben al que responde antes. Te preparo una web que carga rápido y deja el WhatsApp a un toque.",
    points: [
      "Webs para clínicas, comercios, talleres y profesionales.",
      "SEO local básico: títulos, zona y datos de contacto.",
      "Mantenimiento para renovar SSL, copias y contenidos.",
    ],
    nearby: ["Móstoles", "Leganés", "Madrid", "Villaviciosa de Odón"],
  },
];

export function getZone(slug: string) {
  return zones.find((zone) => zone.slug === slug);
}
