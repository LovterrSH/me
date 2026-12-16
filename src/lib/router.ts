export type RouteId =
  | 'home'
  | 'about'
  | 'projects'
  | 'ctf'
  | 'osu'
  | 'tools'
  | 'contact';

export interface RouteMeta {
  id: RouteId;
  path: string;
  sec: string;
  tag: string;
  cmd: string;
  short: string;
  label: string;
  title: string;
  pageTitle: string;
}

export const ROUTES: RouteMeta[] = [
  {
    id: 'home',
    path: '/',
    sec: '00',
    tag: 'HOME',
    cmd: './home',
    short: 'HOM',
    label: 'HOME',
    title: 'SYSTEM OVERVIEW',
    pageTitle: 'home',
  },
  {
    id: 'about',
    path: '/about',
    sec: '01',
    tag: 'INFO',
    cmd: 'man about',
    short: 'ABO',
    label: 'ABOUT',
    title: 'PROFILE & MATRIX',
    pageTitle: 'about',
  },
  {
    id: 'projects',
    path: '/projects',
    sec: '02',
    tag: 'PROJ',
    cmd: 'ls projects/',
    short: 'PRO',
    label: 'PROJECTS',
    title: 'PROJECT ARCHIVE',
    pageTitle: 'project',
  },
  {
    id: 'ctf',
    path: '/ctf',
    sec: '03',
    tag: 'CTF',
    cmd: 'ls ctf/',
    short: 'CTF',
    label: 'CTF LOG',
    title: 'CTF & COMPETITIONS',
    pageTitle: 'ctf',
  },
  {
    id: 'osu',
    path: '/osu',
    sec: '04',
    tag: 'OSU',
    cmd: 'osu --stat',
    short: 'OSU',
    label: 'OSU!',
    title: 'OSU! TELEMETRY',
    pageTitle: 'osu! mania',
  },
  {
    id: 'tools',
    path: '/tools',
    sec: '05',
    tag: 'TOOL',
    cmd: './tools',
    short: 'TOO',
    label: 'TOOLS',
    title: 'UTILITIES & WORKBENCH',
    pageTitle: 'tools',
  },
  {
    id: 'contact',
    path: '/contact',
    sec: '06',
    tag: 'MAIL',
    cmd: './contact',
    short: 'CON',
    label: 'CONTACT',
    title: 'CONTACT & CHANNELS',
    pageTitle: 'contact',
  },
];

export function pathToRoute(pathname: string): RouteId {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const found = ROUTES.find((r) => r.path === clean);
  return found ? found.id : 'home';
}

export function getRouteMeta(id: RouteId): RouteMeta {
  return ROUTES.find((r) => r.id === id) ?? ROUTES[0];
}
