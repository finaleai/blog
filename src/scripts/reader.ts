import { translate } from '../utils/locale';
import { getReadingProgress, saveReadingProgress, type ReadingProgress } from '../utils/reading';
const t = translate(document.documentElement.lang === 'en');

type TextSize = 'default' | 'large' | 'extra-large';

const textSizeKey = 'finaleai-reader-text-size';

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Reading controls still work in browsers that disable storage.
  }
}

function getTextSize(value: string | null): TextSize {
  return value === 'large' || value === 'extra-large' ? value : 'default';
}

function initializeReader() {
  const article = document.querySelector<HTMLElement>('[data-article-id]');
  const prose = document.querySelector<HTMLElement>('#article-prose');
  const progressTrack = document.querySelector<HTMLElement>('#reading-progress-track');
  const progressBar = document.querySelector<HTMLElement>('#reading-progress-bar');
  const postId = article?.dataset.articleId;
  if (!article || !postId || !prose || !progressTrack || !progressBar) return;

  const toolbar = article.querySelector<HTMLElement>('[data-reader-toolbar]');
  const textSize = article.querySelector<HTMLSelectElement>('[data-reader-size]');
  const resumeButton = article.querySelector<HTMLButtonElement>('[data-reader-resume]');
  const siteHeader = document.querySelector<HTMLElement>('.site-header');
  const mobileToc = article.querySelector<HTMLDetailsElement>('.mobile-toc');
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-toc-slug]'));
  const tocIds = new Set(tocLinks.map(link => link.dataset.tocSlug));
  const headings = Array.from(prose.querySelectorAll<HTMLElement>('h2[id], h3[id]'))
    .filter(heading => tocIds.has(heading.id));

  const saved = getReadingProgress().get(postId);
  let furthest = saved?.percent ?? 0;
  let pendingSave = 0;
  let renderFrame = 0;
  let activeHeading = '';
  let previousHeaderBottom = -1;
  let notesJump: 'none' | 'moving' | 'arrived' = window.location.hash === '#article-notes' ? 'moving' : 'none';

  const setTextSize = (size: TextSize) => {
    article.dataset.readerSize = size;
    if (textSize) textSize.value = size;
  };

  const readingBounds = () => {
    const headerBottom = siteHeader?.getBoundingClientRect().bottom ?? 0;
    const readingLine = headerBottom + 24;
    const { top, bottom } = prose.getBoundingClientRect();
    const start = window.scrollY + top - readingLine;
    const end = Math.max(start + 1, window.scrollY + bottom - window.innerHeight + 24);
    return { headerBottom, readingLine, start, end };
  };

  function getPercent({ start, end } = readingBounds()) {
    const percent = (window.scrollY - start) / (end - start) * 100;
    return Math.round(Math.min(100, Math.max(0, percent)) * 10) / 10;
  }

  const updatePage = () => {
    renderFrame = 0;
    const bounds = readingBounds();
    const percent = getPercent(bounds);
    if (notesJump === 'moving' && percent === 100) notesJump = 'arrived';
    if (notesJump === 'arrived' && percent < 100) notesJump = 'none';
    let currentHeading = '';
    const extra = mobileToc?.classList.contains('long-toc') && mobileToc.offsetHeight ? 58 : 0;
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top > bounds.readingLine + extra + 2) break;
      currentHeading = heading.id;
    }

    if (previousHeaderBottom !== bounds.headerBottom) {
      previousHeaderBottom = bounds.headerBottom;
      article.style.setProperty('--reader-anchor-offset', `${bounds.readingLine}px`);
      progressTrack.style.top = `${Math.max(0, bounds.headerBottom)}px`;
    }
    progressBar.style.transform = `scaleX(${percent / 100})`;

    if (activeHeading === currentHeading) return;
    activeHeading = currentHeading;
    for (const link of tocLinks) {
      if (link.dataset.tocSlug === activeHeading) {
        link.setAttribute('aria-current', 'location');
        const pane = link.closest<HTMLElement>('.toc-box, .mobile-toc nav');
        if (pane?.clientHeight && !pane.matches(':hover, :focus-within')) {
          const top = link.getBoundingClientRect().top - pane.getBoundingClientRect().top;
          if (top < 0 || top + link.offsetHeight > pane.clientHeight) {
            pane.scrollTop += top - pane.clientHeight / 3;
          }
        }
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  function schedulePageUpdate() {
    if (!renderFrame) renderFrame = window.requestAnimationFrame(updatePage);
  }

  const savePosition = () => {
    window.clearTimeout(pendingSave);
    pendingSave = 0;
    if (notesJump !== 'none') return;
    const percent = getPercent();
    if (percent < 1 || percent <= furthest) return;

    furthest = percent;
    saveReadingProgress(postId, { percent, scrollY: Math.round(window.scrollY), updatedAt: Date.now() });
  };

  const restorePosition = (position: ReadingProgress) => {
    const { start, end, readingLine } = readingBounds();
    const relativeTop = start + (end - start) * position.percent / 100;
    const top = Math.abs(relativeTop - position.scrollY) < 12 ? position.scrollY : relativeTop;
    window.scrollTo({ top, behavior: 'instant' });

    const nextBlock = Array.from(prose.children).find((block) => block.getBoundingClientRect().bottom > readingLine);
    if (nextBlock instanceof HTMLElement) {
      if (!nextBlock.hasAttribute('tabindex')) nextBlock.tabIndex = -1;
      nextBlock.focus({ preventScroll: true });
    }
    schedulePageUpdate();
  };

  setTextSize(getTextSize(readStorage(textSizeKey)));
  textSize?.addEventListener('change', () => {
    const size = getTextSize(textSize.value);
    setTextSize(size);
    writeStorage(textSizeKey, size);
    schedulePageUpdate();
  });

  if (saved && saved.percent < 100 && resumeButton) {
    resumeButton.textContent = t(`继续阅读 · ${Math.min(99, Math.ceil(saved.percent))}%`, `Continue reading · ${Math.min(99, Math.ceil(saved.percent))}%`);
    resumeButton.hidden = false;
    resumeButton.addEventListener('click', () => restorePosition(saved));
  }

  if (toolbar) toolbar.hidden = false;

  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.get('resume') === '1') {
    currentUrl.searchParams.delete('resume');
    window.history.replaceState(window.history.state, '', currentUrl);
    if (!currentUrl.hash && saved && saved.percent < 100 && window.scrollY === 0) {
      const resumeOnLoad = () => {
        if (window.scrollY === 0) window.requestAnimationFrame(() => restorePosition(saved));
      };
      if (document.readyState === 'complete') resumeOnLoad();
      else window.addEventListener('load', resumeOnLoad, { once: true });
    }
  }

  for (const link of tocLinks) {
    if (mobileToc?.contains(link)) link.addEventListener('click', () => { mobileToc.open = false; });
  }

  window.addEventListener('journal:jump-to-notes', () => { notesJump = 'moving'; });
  window.addEventListener('hashchange', () => {
    if (window.location.hash !== '#article-notes') notesJump = 'none';
    else if (notesJump === 'none') notesJump = 'moving';
  });

  window.addEventListener('scroll', () => {
    schedulePageUpdate();
    if (!pendingSave) pendingSave = window.setTimeout(savePosition, 300);
  }, { passive: true });
  window.addEventListener('pagehide', () => { if (pendingSave) savePosition(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && pendingSave) savePosition();
  });
  window.addEventListener('resize', schedulePageUpdate);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedulePageUpdate);
    observer.observe(prose);
    if (siteHeader) observer.observe(siteHeader);
  }
  schedulePageUpdate();
}

initializeReader();
