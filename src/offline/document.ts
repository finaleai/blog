import { sitePath } from '../utils/site-path';
import offlineTemplate from './offline.html?raw';
import { SITE_CONFIG } from '../site.config';
import { escapeXml } from '../utils/xml';

export const offlineDocument = offlineTemplate
  .replace('__SITE_HOME__', sitePath('/'))
  .replaceAll('__SITE_TITLE__', () => escapeXml(SITE_CONFIG.title))
  .replaceAll('__SITE_LANGUAGE__', () => escapeXml(SITE_CONFIG.language));
