// Keep content and local drafts portable between the root preview and GitHub Pages.
const prefix = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string): string {
  if (!prefix || !path.startsWith('/') || path.startsWith('//')) return path;
  // Use directory URLs directly on Pages, including when a query or fragment follows.
  const pathname = path.split(/[?#]/, 1)[0];
  const isPage = /^\/(?:en\/)?(archive|projects|moments|reading|studio|kb|posts\/.+)$/.test(pathname);
  return prefix + (isPage && !pathname.endsWith('/') ? path.replace(pathname, pathname + '/') : path);
}

export function localPath(path: string): string {
  return prefix && path.startsWith(prefix + '/') ? path.slice(prefix.length) : path;
}
