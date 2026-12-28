export const about = [
  "Senior Java Developer en el sector asegurador (Capgemini / AXA Seguros). Conozco el ciclo completo de gestión de siniestros: análisis funcional y técnico, desarrollo, puesta en producción y resolución de incidencias complejas en entornos Agile.",
  "Mi trabajo combina dominio real de tramitación de siniestros —altas, bajas, cambios, cartera, notificaciones— con IA aplicada al negocio, ya usada en sistemas de producción, y una transición de Struts/J2EE hacia Spring Boot 3, APIs REST y arquitectura en capas.",
  "Stack actual: Java, Struts 2, JavaScript, PL/SQL, Unix y Git. En formación y evolución: Spring Boot 3, Spring AI, LangChain4j, PostgreSQL, RabbitMQ y Docker. Además desarrollo webs de principio a fin con Astro y React: tiendas, webs de negocio, herramientas y mantenimiento.",
] as const;

export const experience = [
  {
    company: "Capgemini",
    role: "Consultor / Desarrollador Senior",
    period: "15 jun 2018 – actualidad",
    client: "AXA Seguros",
    description:
      "Desarrollo y mantenimiento de aplicaciones de gestión de siniestros en entorno enterprise. Ciclo de vida completo: análisis funcional y técnico, desarrollo, producción y resolución de incidencias. Coordinación Agile, toma de requerimientos e integración de IA en el sistema de producción.",
    highlight:
      "Migración Struts a Struts 2 (v6): JDK 8 a 17, JBoss 7.0.9 a 7.4.9, Maven y migración de una librería con tags personalizados de alta complejidad. Transición de configuración XML a XML + anotaciones Java.",
    tags: ["Java 8/17", "Struts 2", "PL/SQL", "JavaScript", "Unix", "Git", "JBoss", "Maven", "IA en producción", "Agile"],
  },
  {
    company: "La Pecera de Ideas",
    role: "Consultor Junior",
    period: "2016 – 2017",
    client: "Startup · Madrid",
    description: "Desarrollo web en PHP y JavaScript. Captación y seguimiento de clientes en entorno startup.",
    highlight: "",
    tags: ["PHP", "JavaScript"],
  },
  {
    company: "Vipicul",
    role: "Desarrollador en prácticas",
    period: "2018",
    client: "Madrid",
    description:
      "Mapeado interactivo con Google Maps API (JSP + Python/JSON) para visualización de radares de vipicultivos.",
    highlight: "",
    tags: ["JSP", "Python", "Google Maps API"],
  },
] as const;

export const skillGroups = [
  {
    category: "Legacy y dominio seguros",
    skills: ["Java JDK 8/17", "Struts 2 / J2EE", "PL/SQL", "Gestión de siniestros", "Unix / Git", "Maven / JBoss"],
  },
  {
    category: "Spring Boot y modernización",
    skills: ["Spring Boot 3", "REST API / JPA", "JUnit 5 / MockMvc", "PostgreSQL", "RabbitMQ", "Docker Compose"],
  },
  {
    category: "IA documental y agentes",
    skills: [
      "Spring AI / LangChain4j",
      "Orquestación de agentes",
      "Apache Tika",
      "Prompt engineering",
      "Optimización de tokens",
      "GitHub Copilot",
    ],
  },
  {
    category: "Frontend y web",
    skills: ["JavaScript", "React", "Astro", "HTML / CSS", "Tiendas online", "Mantenimiento web"],
  },
] as const;
