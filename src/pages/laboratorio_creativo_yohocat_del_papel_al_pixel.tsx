import type { HeadFC, PageProps } from "gatsby";
import { LaboratorioForm } from "../components/LaboratorioForm";
import { MessageIsland } from "../components/MessageIsland";
import { Seo } from "../components/Seo";

export default function LaboratorioPage(_props: PageProps) {
  return (
    <MessageIsland
      tag="Inscripción abierta"
      title="Laboratorio Creativo Yohocat: Del papel al píxel - Vol. 1."
      text="Un espacio donde niñas, niños y jóvenes de 10 a 18 años crean juntos un videojuego sobre su territorio: del collage a la animación, del sonido a la programación. 16 sesiones en la Casa de Juventud Huitaca y muestra final en la Casa de la Cultura de Fontibón."
    >
      <LaboratorioForm />
    </MessageIsland>
  );
}

export const Head: HeadFC = () => (
  <Seo
    title="Inscripción — Laboratorio Creativo Yohocat Del Papel Al Pixel"
    pathname="/laboratorio_creativo_yohocat_del_papel_al_pixel/"
    description="Inscríbete al Laboratorio Creativo Yohocat: Del papel al píxel Vol. 1. Cupos limitados para niñas, niños y jóvenes de Fontibón entre 10 y 18 años."
  />
);
