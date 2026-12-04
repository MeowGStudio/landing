export type IconName =
  | "heart"
  | "flag"
  | "eye"
  | "star"
  | "mail"
  | "boat"
  | "folder";

export type Accent = "sky" | "yellow" | "green" | "orange" | "brown";

export interface NavItem {
  id: string;
  label: string;
  icon: IconName;
  color: Accent;
}

export interface ProjectItem {
  id: string;
  label: string; // usado solo como alt / aria-label
  href: string;
  logo: string;
  external?: boolean;
}

export type IslandBlock =
  | { type: "title"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "paths"; paths: { title: string; text: string }[] }
  | { type: "method"; title: string; items: string[] }
  | { type: "projects"; items: ProjectItem[] };

export interface IslandData {
  id: string;
  variant: "who" | "mission" | "vision" | "what" | "contact" | "laboratorio";
  flip?: boolean;
  blob: 1 | 2 | 3 | 4 | 5;
  icon: IconName;
  tag: string;
  blocks: IslandBlock[];
  links?: { label: string; href: string; external?: boolean }[];
}

export type Cleanup = () => void;

export interface IslandState {
  shown: boolean;
  onScreen: boolean;
}

export interface IslandController {
  entry: gsap.core.Timeline;
  state: IslandState;
  syncLoops: () => void;
  pin: ScrollTrigger | null;
}

export interface IslandElements {
  island: HTMLElement;
  section: HTMLElement;
}

export interface TrailElements {
  wrap: HTMLElement;
  svg: SVGSVGElement;
  guide: SVGPathElement;
  prints: SVGGElement;
}

export interface JourneyElements {
  main: HTMLElement;
  boat: HTMLElement;
  logo: SVGSVGElement;
  startBuoy: HTMLElement;
  buoys: HTMLElement[];
  trail: TrailElements;
}

export interface HudElements {
  slots: HTMLAnchorElement[];
  stops: HTMLElement[];
  bar: HTMLElement;
  footer: HTMLElement | null;
}

export interface HomeRefs {
  main: React.RefObject<HTMLElement>;
  hud: React.RefObject<HTMLElement>;
  footer: React.RefObject<HTMLElement>;
}
