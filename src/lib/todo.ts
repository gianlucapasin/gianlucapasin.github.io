// Escapes text, turns Markdown-style [text](https://…) into links,
// and highlights "[DA COMPLETARE…]" placeholders so they are easy to spot.
export function mark(s = ''): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s"]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\[DA COMPLETARE[^\]]*\]/g, (m) => `<span class="todo">${m}</span>`);
}

export const isTodo = (s?: string) => !s || s.includes('[DA COMPLETARE');
