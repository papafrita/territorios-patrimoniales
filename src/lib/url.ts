const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Antepone la ruta base del sitio (p. ej. en GitHub Pages) a una ruta interna. */
export function url(path: string): string {
  return `${base}${path}`;
}

/** Quita la ruta base de un pathname para compararlo con rutas internas. */
export function stripBase(pathname: string): string {
  const path = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return path.replace(/\/$/, '') || '/';
}
