import { translate } from '../utils/locale';
import { sitePath } from '../utils/site-path';
const t = translate(document.documentElement.lang === 'en');
export interface OfflineArticle {
  path: string;
  title: string;
  bytes: number;
  savedAt: number;
}

type OfflineCommand =
  | { type: 'offline-list' }
  | { type: 'offline-remove'; path: string }
  | { type: 'offline-save'; path: string; title: string; html: string; assets: string[] };

type OfflineState = { articles: OfflineArticle[]; capacity: number };

interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const installPromptChanged = 'finaleai-install-prompt';
let registration: Promise<ServiceWorkerRegistration> | undefined;
let installPrompt: InstallPromptEvent | null = null;

function vendorSupport() {
  return window.isSecureContext && 'serviceWorker' in navigator && 'caches' in window;
}

function register() {
  if (!vendorSupport()) throw new Error(t('当前浏览器或预览地址不支持离线阅读。请使用本机预览地址。', 'Offline reading is unavailable in this browser or at this address.'));
  registration ??= navigator.serviceWorker.register(sitePath('/offline-sw.js'), { updateViaCache: 'none' }).catch((error) => {
    registration = undefined;
    throw error;
  });
  return registration;
}

function withTimeout<T>(operation: Promise<T>, milliseconds: number, message: string) {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(message)), milliseconds);
    operation.then(resolve, reject).finally(() => window.clearTimeout(timer));
  });
}

async function getWorker() {
  const registered = await register();
  if (registered.active?.state === 'activated') return registered.active;
  const ready = await withTimeout(navigator.serviceWorker.ready, 8_000, t('离线功能未能启动，请刷新后重试。', 'Could not start offline reading. Refresh and retry.'));
  if (!ready.active) throw new Error(t('离线功能暂时不可用，请刷新后重试。', 'Offline reading is unavailable. Refresh and try again.'));
  return ready.active;
}

export function startOfflineSupport() {
  if (!vendorSupport()) return;
  void register().catch(() => {});
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event as InstallPromptEvent;
    window.dispatchEvent(new Event(installPromptChanged));
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    window.dispatchEvent(new Event(installPromptChanged));
  });
}

export function canInstallApp() {
  return installPrompt !== null;
}

export async function installApp() {
  const prompt = installPrompt;
  if (!prompt) return false;
  installPrompt = null;
  try {
    return (await prompt.prompt()).outcome === 'accepted';
  } finally {
    window.dispatchEvent(new Event(installPromptChanged));
  }
}

export async function offlineRequest(command: OfflineCommand) {
  const worker = await getWorker();
  const channel = new MessageChannel();
  try {
    return await withTimeout(new Promise<OfflineState>((resolve, reject) => {
      channel.port1.onmessage = ({ data }) => {
        if (data?.ok) resolve({ articles: data.articles, capacity: data.capacity });
        else reject(new Error(data?.message ?? t('离线操作失败，请重试。', 'Offline operation failed. Try again.')));
      };
      worker.postMessage(command, [channel.port2]);
    }), 25_000, t('等待离线操作超时，请重试。', 'Offline operation timed out. Try again.'));
  } finally {
    channel.port1.close();
  }
}

export async function saveOfflineArticle(path: string, title: string) {
  const abort = new AbortController();
  const timer = window.setTimeout(() => abort.abort(), 12_000);
  const expected = new URL(path, location.href);
  let html: string;
  let destination: URL;
  try {
    const response = await fetch(path, { cache: 'reload', signal: abort.signal });
    destination = new URL(response.url, location.href);
    if (response.status !== 200 || destination.origin !== expected.origin
      || destination.pathname.replace(/\/$/, '') !== expected.pathname.replace(/\/$/, '')
      || !response.headers.get('Content-Type')?.includes('text/html')) {
      throw new Error('Unexpected article response');
    }
    html = await response.text();
  } catch {
    throw new Error(t('无法下载这篇文章，请刷新后重试。', 'Could not download this article. Refresh and retry.'));
  } finally {
    window.clearTimeout(timer);
  }

  // The detached template parses media attributes without loading resources.
  const template = document.createElement('template');
  template.innerHTML = html;
  if (!template.content.querySelector('article[data-article-id]')) throw new Error(t('无法识别这篇文章，请刷新后重试。', 'Could not identify this article. Refresh and retry.'));

  const assetPaths = new Set<string>();
  const selectors = [
    'img[src]', 'source[src]', 'script[src]', 'link[rel="stylesheet"][href]',
    'link[rel="modulepreload"][href]', 'link[rel="preload"][href]', 'link[rel="icon"][href]',
  ].join(',');
  const addPath = (value: string) => {
    if (!value || value.startsWith('#')) return;
    try {
      const url = new URL(value, destination);
      if (url.origin === expected.origin) assetPaths.add(url.href);
    } catch {
      // Ignore invalid resource URLs.
    }
  };
  for (const node of template.content.querySelectorAll(selectors)) {
    addPath(node.getAttribute('src') ?? node.getAttribute('href') ?? '');
  }
  for (const node of template.content.querySelectorAll('img[srcset], source[srcset]')) {
    for (const candidate of (node.getAttribute('srcset') ?? '').split(',')) {
      if (!candidate.trim().startsWith('data:')) addPath(candidate.trim().split(/\s+/)[0] ?? '');
    }
  }

  return offlineRequest({ type: 'offline-save', path, title, html, assets: [...assetPaths] });
}
