import type { IslandData } from "../types";

export const ISLANDS: IslandData[] = [
  {
    id: "quienes",
    variant: "who",
    blob: 1,
    icon: "heart",
    tag: "Quiénes somos",
    blocks: [
      { type: "title", text: "Aquí las ideas se salen del papel" },
      {
        type: "paragraph",
        text: "¡Somos Yohocat Studio, un estudio de videojuegos!",
      },
      {
        type: "paragraph",
        text: "Aquí una idea que cabía en un cuaderno aprende a moverse, a contar y a jugar. Queremos que cada juego lleve nuestra firma y se quede en la memoria. Abrimos la puerta a jóvenes que quieren aprender arte y tecnología haciendo que sus ideas también se muevan, cuenten y jueguen.",
      },
    ],
  },
  {
    id: "mision",
    variant: "mission",
    flip: true,
    blob: 2,
    icon: "flag",
    tag: "Misión",
    blocks: [
      { type: "title", text: "Mapas para mundos por imaginar" },
      {
        type: "paragraph",
        text: "Nos mueve hacer videojuegos que cuenten historias y despierten emociones. Esa es la clase de juego que queremos construir: uno donde la imaginación y la tecnología vayan en el mismo equipo.",
      },
      {
        type: "paragraph",
        text: "Importa porque jugar también es una forma de entender el mundo. Invitamos a jóvenes a aprender arte y tecnología con nosotros, para que encuentren su propia voz.",
      },
    ],
  },
  {
    id: "vision",
    variant: "vision",
    blob: 3,
    icon: "eye",
    tag: "Visión",
    blocks: [
      {
        type: "title",
        text: "Un estudio que deje huella, y no solo en la pantalla",
      },
      {
        type: "paragraph",
        text: "Nuestra visión es un estudio de videojuegos con siete vidas: que dure, que cambie y que siga jugando. Queremos que cada experiencia artística inspire a otros a imaginar y explorar.",
      },
      {
        type: "paragraph",
        text: "Porque un estudio también mueve cultura. Queremos un lugar donde el arte, en todas sus formas, encuentre pantalla, escenario y público. Allí también suben los jóvenes que aprenden arte y tecnología con nosotros.",
      },
    ],
  },
  {
    id: "hacemos",
    variant: "what",
    flip: true,
    blob: 4,
    icon: "star",
    tag: "Qué hacemos",
    blocks: [
      { type: "title", text: "Dos frentes, una misma obsesión: crear" },
      {
        type: "paths",
        paths: [
          {
            title: "Videojuegos",
            text: "Aquí vive lo que más nos mueve: videojuegos independientes con alma de aventura. El primero ya tiene su mundo, con reglas propias para pisar, explorar y recordar. Un buen juego se queda con quien lo juega, y queremos que quien termine quiera volver a empezar.",
          },
          {
            title: "Compartir el instinto",
            text: "Esta parte les pertenece a los jóvenes. En talleres, mentorías y encuentros abiertos a la comunidad, ponemos herramientas de verdad en sus manos. Aquí no hay espectadores: compartimos lo que sabemos para que cada quien encuentre su voz.",
          },
        ],
      },
      {
        type: "method",
        title: "Nuestros ingredientes:",
        items: [
          "Artes plásticas",
          "Ilustración",
          "Animación",
          "Narrativa",
          "Sonido",
          "Programación",
          "Curiosidad",
        ],
      },
    ],
  },
  {
    id: "proyectos",
    variant: "laboratorio",
    flip: true,
    blob: 3,
    icon: "folder",
    tag: "Proyecto 2027",
    blocks: [
      {
        type: "title",
        text: "Laboratorio Creativo Yohocat Del papel al píxel · Vol. 1.",
      },
      {
        type: "paragraph",
        text: "Un laboratorio donde niñas, niños y jóvenes de Fontibón crean juntos un videojuego sobre su territorio: del collage a la animación, del sonido a la programación.",
      },
      {
        type: "method",
        title: "16 sesiones · 10 a 18 años · Fontibón",
        items: [
          "Collage",
          "Animación cut out",
          "Sonido y voces",
          "Programación",
        ],
      },
    ],
    links: [{ href: "/laboratorio/", label: "Inscribirme al laboratorio" }],
  },
  {
    id: "contacto",
    variant: "contact",
    blob: 5,
    icon: "mail",
    tag: "Contacto",
    blocks: [
      { type: "title", text: "¿Jugamos?" },
      {
        type: "paragraph",
        text: "Este es nuestro puerto: aquí llegan quienes quieren jugar, colaborar o simplemente saludar. Un juego se disfruta mejor en compañía, ¡así que escríbenos! Si eres joven o acompañas a jóvenes, escríbenos también. Hablamos de talleres, mentorías y encuentros para tu comunidad y de todo lo que se puede aprender haciendo.",
      },
    ],
    links: [
      {
        label: "yohocatstudio@gmail.com",
        href: "mailto:yohocatstudio@gmail.com",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/yohocatstudio",
        external: true,
      },
      {
        label: "TikTok",
        href: "https://www.tiktok.com/@yohocatstudio",
        external: true,
      },
    ],
  },
];
