type RenderCollection = (filters: FormData, linkedCard?: HTMLElement) => void;

export function connectCollectionFilters(
  form: HTMLFormElement,
  cards: readonly HTMLElement[],
  render: RenderCollection,
): () => void {
  const controls = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('select[name], input[name]'));
  const names = new Set(controls.map((control) => control.name));

  function linkedCard(): HTMLElement | undefined {
    return cards.find((card) => window.location.hash === `#${encodeURIComponent(card.id)}`);
  }

  function refresh(): void {
    const target = linkedCard();
    const revealTarget = target?.hidden;
    render(new FormData(form), target);
    if (target && revealTarget) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
  }

  function readLocation(): void {
    const params = new URLSearchParams(window.location.search);
    for (const control of controls) {
      const value = params.get(control.name);
      if (control instanceof HTMLSelectElement) {
        control.value = value ?? '';
        if (control.selectedIndex < 0) control.selectedIndex = 0;
      } else if (control.type === 'search') {
        control.value = (value ?? '').slice(0, control.maxLength);
      } else if (control.type === 'radio') {
        const valid = controls.some((other) => other.name === control.name && other.value === value);
        control.checked = valid ? value === control.value : control.defaultChecked;
      } else {
        control.checked = value === control.value;
      }
    }
    refresh();
  }

  function applyFilters(): void {
    const url = new URL(window.location.href);
    const filters = new FormData(form);
    for (const name of names) url.searchParams.delete(name);
    for (const [name, value] of filters) {
      if (typeof value === 'string' && value) url.searchParams.set(name, value);
    }
    if (linkedCard()) url.hash = '';
    if (url.href !== window.location.href) window.history.pushState(window.history.state, '', url);
    render(filters);
  }

  form.addEventListener('change', applyFilters);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    applyFilters();
  });
  form.addEventListener('reset', () => window.setTimeout(applyFilters, 0));
  window.addEventListener('popstate', readLocation);
  window.addEventListener('hashchange', refresh);

  readLocation();
  form.hidden = false;
  return refresh;
}
