// Simple markdown-to-HTML renderer (no heavy dependencies needed for basic MDX)
export function renderMarkdown(content: string): string {
  let html = content
    // Headers h2
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    // Headers h3
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Horizontal rules
    .replace(/^---$/gm, '<hr>')
    // Paragraphs (blank-line-separated blocks that aren't headers/hr)
    .split(/\n\n+/)
    .map(block => {
      block = block.trim();
      if (!block) return '';
      if (block.startsWith('<h') || block.startsWith('<hr')) return block;
      return `<p>${block.replace(/\n/g, ' ')}</p>`;
    })
    .join('\n');

  return html;
}
