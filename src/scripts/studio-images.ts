const endpoint = '/__journal/studio/images';
const imageUrl = (file: string) => '/images/' + file.split('/').map(encodeURIComponent).join('/');

export function attachStudioImages(root: HTMLElement, draftId: () => string) {
  const dialog = root.querySelector<HTMLDialogElement>('#studio-images');
  if (!dialog) return;
  const get = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const body = get<HTMLTextAreaElement>('#studio-body');
  const cover = get<HTMLInputElement>('#studio-cover');
  const coverAlt = get<HTMLInputElement>('#studio-cover-alt');
  const search = get<HTMLInputElement>('[data-image-search]');
  const photo = get<HTMLInputElement>('[data-image-import]');
  const alt = get<HTMLInputElement>('[data-image-alt]');
  const list = get<HTMLFieldSetElement>('[data-image-list]');
  const status = get<HTMLElement>('[data-image-status]');
  const retry = get<HTMLButtonElement>('[data-image-retry]');
  const apply = get<HTMLButtonElement>('[data-image-apply]');
  let files: string[] = [];
  let selected = '';
  let mode = 'body';
  let generation = 0;
  let initialId = '';
  let initialValue = '';
  let initialAlt = '';
  let start = 0;
  let end = 0;

  function render() {
    const term = search.value.trim().normalize('NFKC').toLowerCase();
    const visible = files.filter((file) => file.normalize('NFKC').toLowerCase().includes(term));
    const paths = new Set(files);
    if (!visible.includes(selected)) selected = '';
    list.querySelectorAll('label').forEach((label) => label.remove());
    for (const file of visible) {
      const item = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'studio-image-choice';
      radio.value = file;
      radio.checked = file === selected;
      const img = document.createElement('img');
      const webp = file.replace(/\.jpe?g$/i, '.webp');
      img.src = imageUrl(paths.has(webp) ? webp : file);
      img.alt = '';
      img.loading = 'lazy';
      const name = document.createElement('span');
      name.textContent = file;
      item.append(radio, img, name);
      list.append(item);
    }
    apply.disabled = !selected;
    status.textContent = visible.length ? `${visible.length} 张图片` : term ? '没有匹配的图片。' : '项目里还没有图片。';
  }

  async function readFiles() {
    const token = ++generation;
    list.disabled = photo.disabled = apply.disabled = true;
    retry.hidden = true;
    status.textContent = '正在读取项目图片…';
    try {
      const res = await fetch(endpoint, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json() as { files: string[] };
      if (generation !== token) return;
      files = data.files;
      if (mode === 'cover') {
        let path = '';
        try {
          const current = new URL(cover.value, location.origin);
          if (current.origin === location.origin) path = current.pathname;
        } catch { /* A manually entered cover can always be replaced. */ }
        selected = files.find((file) => imageUrl(file) === path) ?? '';
      }
      render();
    } catch {
      if (generation !== token) return;
      status.textContent = '无法读取项目图库。请检查本地预览后重试。';
      retry.hidden = false;
    } finally {
      if (generation === token) list.disabled = photo.disabled = false;
    }
  }

  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-pick-image]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      mode = button.dataset.pickImage!;
      start = body.selectionStart;
      end = body.selectionEnd;
      initialId = draftId();
      initialAlt = coverAlt.value;
      initialValue = mode === 'body' ? body.value : cover.value;
      alt.value = mode === 'body' ? body.value.slice(start, end).replace(/\s+/g, ' ').slice(0, 180) : coverAlt.value;
      apply.textContent = mode === 'body' ? '插入正文' : '设为封面';
      selected = search.value = '';
      files = [];
      render();
      dialog.showModal();
      search.focus();
      void readFiles();
    });
  }

  retry.addEventListener('click', () => void readFiles());
  get('[data-image-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { generation++; });
  search.addEventListener('input', () => { if (!list.disabled && retry.hidden) render(); });
  list.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement) {
      selected = event.target.value;
      apply.disabled = false;
    }
  });

  photo.addEventListener('change', async () => {
    const file = photo.files?.[0];
    photo.value = '';
    if (!file) return;
    if (file.size > 12 * 1024 * 1024) { status.textContent = '照片超过 12 MB，请选择较小的图片。'; return; }
    const token = ++generation;
    photo.disabled = list.disabled = apply.disabled = true;
    retry.hidden = true;
    status.textContent = '正在转换并保存照片…';
    try {
      const response = await fetch(endpoint + '?name=' + encodeURIComponent(file.name), { method: 'POST', body: file });
      const data = await response.json();
      if (generation !== token) return;
      if (!response.ok) {
        const messages: Record<string, string> = {
          'image-format': '请选择 JPG、PNG 或静态 WebP 照片。',
          'invalid-image': '无法读取照片。请选择 5000 万像素以内的静态 JPG、PNG 或 WebP。',
          'image-conflict': '项目中有同名文件。请更改照片文件名后重试。',
          'too-large': '照片超过 12 MB。',
        };
        throw new Error(messages[data.error] ?? '导入失败，请重新选择照片。');
      }
      selected = data.file;
      files = [selected, ...files.filter((path) => path !== selected)];
      search.value = '';
      render();
      status.textContent = `${data.reused ? '已选中已有照片' : '照片已存入项目'} · ${data.width} × ${data.height} · ${Math.ceil(data.size / 1024)} KB`;
      alt.focus();
    } catch (error) {
      if (generation === token) status.textContent = error instanceof Error ? error.message : '导入失败，请重试。';
    } finally {
      if (generation === token) {
        photo.disabled = list.disabled = false;
        apply.disabled = !selected;
      }
    }
  });

  apply.addEventListener('click', () => {
    if (!selected) return;
    const field = mode === 'body' ? body : cover;
    if (draftId() !== initialId || field.value !== initialValue || (mode === 'cover' && coverAlt.value !== initialAlt)) {
      status.textContent = '草稿内容已更新，请关闭图库，在最新草稿上重新选择。';
      return;
    }
    const path = imageUrl(selected);
    if (mode === 'body') {
      const label = alt.value.trim().replace(/([\\\[\]*_`~<>!&])/g, '\\$1');
      const markdown = `![${label}](<${path}>)`;
      if (body.value.length - (end - start) + markdown.length > body.maxLength) {
        status.textContent = '正文已达到字数上限，请先精简后再插入图片。';
        return;
      }
      body.setRangeText(markdown, start, end, 'end');
    } else {
      if (path.length > cover.maxLength) { status.textContent = '封面路径过长，请缩短图片文件名。'; return; }
      cover.value = path;
      coverAlt.value = alt.value.trim();
    }
    field.dispatchEvent(new Event('input', { bubbles: true }));
    dialog.close();
    field.focus({ preventScroll: true });
  });
}
