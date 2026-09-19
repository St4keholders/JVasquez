export type LinkType = 'web' | 'instagram' | 'whatsapp';

export interface ExternalLink {
  type: LinkType;
  label: string;
  url: string;
}

export interface WindowContent {
  title: string;      // barra de título
  eyebrow: string;    // línea pequeña superior
  heading: string;    // título grande
  meta: string;       // línea gris bajo el título
  body: string;       // HTML de contenido
  links?: ExternalLink[];
  logo?: string;      // se inyecta desde el item padre
}

export interface Experience {
  id: string;
  label: string;      // nombre bajo el icono
  tag: string;        // rol o años bajo el nombre
  logo?: string;      // excluyente con icon
  icon?: string;      // clave de icons.tsx, excluyente con logo
  tile: string;       // color de fondo del azulejo
  x: string;          // posición en escritorio, en %
  y: string;          // posición en escritorio, en %
  xm?: string;        // posición en móvil, en %
  ym?: string;        // posición en móvil, en %
  mobile?: boolean;   // si flota también en móvil
  win: WindowContent;
}

export interface DockItem {
  id?: string;
  name?: string;
  icon?: string;
  tile?: string;
  win?: WindowContent;
  sep?: boolean;      // separador visual
}
