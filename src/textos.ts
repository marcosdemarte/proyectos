import type { Labels } from "yet-another-react-lightbox";
import type { Idioma } from "./data";

/** Textos de la interfaz del componente (no están en locales.json). */
export const textos: Record<
  Idioma,
  {
    verProyecto: string;
    nuevaVentana: string;
    mostrarMas: string;
    abrirGaleria: string;
    /** Textos de la galería (botones, tooltips y lectores de pantalla) */
    galeria: Labels;
  }
> = {
  es: {
    verProyecto: "Ver proyecto",
    nuevaVentana: "(se abre en una ventana nueva)",
    mostrarMas: "Mostrar más proyectos",
    abrirGaleria: "Abrir galería de",
    galeria: {
      Previous: "Anterior",
      Next: "Siguiente",
      Close: "Cerrar",
      Lightbox: "Galería",
      Carousel: "Carrusel",
      Slide: "Imagen",
      "Photo gallery": "Galería de fotos",
      "{index} of {total}": "{index} de {total}",
    },
  },
  en: {
    verProyecto: "View project",
    nuevaVentana: "(opens in a new window)",
    mostrarMas: "Show more projects",
    abrirGaleria: "Open gallery of",
    galeria: {
      Previous: "Previous",
      Next: "Next",
      Close: "Close",
      Lightbox: "Gallery",
      Carousel: "Carousel",
      Slide: "Image",
      "Photo gallery": "Photo gallery",
      "{index} of {total}": "{index} of {total}",
    },
  },
};
