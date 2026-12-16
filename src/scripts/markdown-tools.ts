function replace(input: HTMLTextAreaElement, text: string, start: number, end: number, selection: 'end' | 'select' = 'end') {
  if (input.maxLength >= 0 && input.value.length - (end - start) + text.length > input.maxLength) return false;
  input.setRangeText(text, start, end, selection);
  return true;
}

function inlineFormat(input: HTMLTextAreaElement, before: string, after: string, placeholder: string) {
  const { value, selectionStart: start, selectionEnd: end } = input;
  const selected = value.slice(start, end);
  if (value.slice(start - before.length, start) === before && value.slice(end, end + after.length) === after) {
    replace(input, selected, start - before.length, end + after.length, 'select');
    return;
  }
  const text = selected || placeholder;
  if (replace(input, before + text + after, start, end)) {
    input.setSelectionRange(start + before.length, start + before.length + text.length);
  }
}

function lineFormat(input: HTMLTextAreaElement, prefix: string, placeholder: string, firstLineOnly = false) {
  const { value, selectionStart: start, selectionEnd: end } = input;
  const lineStart = start === 0 ? 0 : value.lastIndexOf('\n', start - 1) + 1;
  const nextLine = value.indexOf('\n', Math.max(start, end - 1));
  const lineEnd = nextLine === -1 ? value.length : nextLine;
  const lines = (value.slice(lineStart, lineEnd) || placeholder).split('\n');
  const targets = firstLineOnly ? lines.slice(0, 1) : lines.filter(Boolean);
  const remove = targets.length > 0 && targets.every((line) => line.startsWith(prefix));
  const result = lines.map((line, index) => {
    if (!line || (firstLineOnly && index > 0)) return line;
    return remove ? line.slice(prefix.length) : prefix + line;
  }).join('\n');
  if (replace(input, result, lineStart, lineEnd)) {
    input.setSelectionRange(lineStart + (remove ? 0 : prefix.length), lineStart + result.length);
  }
}

function format(input: HTMLTextAreaElement, type: string) {
  switch (type) {
    case 'heading': lineFormat(input, '## ', '小标题', true); break;
    case 'bold': inlineFormat(input, '**', '**', '文字'); break;
    case 'list': lineFormat(input, '- ', '列表项'); break;
    case 'link': {
      const { value, selectionStart: start, selectionEnd: end } = input;
      const label = value.slice(start, end) || '链接文字';
      const url = 'https://';
      const urlStart = start + label.length + 3;
      if (replace(input, `[${label}](${url})`, start, end)) input.setSelectionRange(urlStart, urlStart + url.length);
      break;
    }
    case 'code': {
      const start = input.selectionStart;
      const prefix = start > 0 && input.value[start - 1] !== '\n' ? '\n\n' : '';
      const suffix = input.selectionEnd < input.value.length && input.value[input.selectionEnd] !== '\n' ? '\n\n' : '';
      inlineFormat(input, prefix + '```\n', '\n```' + suffix, '代码');
      break;
    }
    default: return;
  }
  input.focus({ preventScroll: true });
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

export function attachMarkdownTools(form: HTMLFormElement, input: HTMLTextAreaElement) {
  for (const button of form.querySelectorAll<HTMLButtonElement>('[data-format]')) {
    button.addEventListener('click', () => format(input, button.dataset.format ?? ''));
  }
  input.addEventListener('keydown', (event) => {
    if (!event.isComposing && !event.altKey && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
      event.preventDefault();
      format(input, 'bold');
    }
  });
}
