import { localPath, sitePath } from './site-path';
import { SITE_CONFIG } from '../site.config';

export const translate = (en: boolean) => (chinese: string, english: string) => en ? english : chinese;

export function locale(pathname: string) {
  const path = localPath(pathname);
  const en = /^\/en(?:\/|$)/.test(path);
  const route = en ? path.slice(3) || '/' : path;
  const t = translate(en);
  const page = (href: string) => sitePath((en ? '/en' : '') + href);
  return {
    en, route, t, page,
    language: en ? 'en' : 'zh-CN',
    title: t(SITE_CONFIG.title, 'A Journal of Light'),
    subtitle: t(SITE_CONFIG.subtitle, 'Notes on life, light and ideas, between the stars and the sea.'),
  };
}
