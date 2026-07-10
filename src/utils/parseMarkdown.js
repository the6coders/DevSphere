/**
 * Minimal Markdown → content-block parser.
 *
 * Supported syntax:
 *   # / ## / ###  → heading (levels 1-3)
 *   > text        → blockquote
 *   - / * text    → unordered list
 *   ```lang\n...\n```  → fenced code block
 *   (everything else) → paragraph
 *
 * Returns an array of blocks compatible with PostBody's `content` prop.
 */
export const parseMarkdown = (text) => {
  if (!text?.trim()) return [];

  const lines = text.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Blank line — skip
    if (!line.trim()) {
      i++;
      continue;
    }

    // Fenced code block
    if (line.trimStart().startsWith("```")) {
      const language = line.trimStart().slice(3).trim() || null;
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: "code", language, code: codeLines.join("\n") });
      i++; // skip closing ```
      continue;
    }

    // Headings
    if (line.startsWith("### ")) {
      blocks.push({ type: "heading", level: 3, text: line.slice(4).trim() });
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push({ type: "heading", level: 2, text: line.slice(3).trim() });
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      // h1 is used as the article title — render as h2 in body
      blocks.push({ type: "heading", level: 2, text: line.slice(2).trim() });
      i++;
      continue;
    }

    // Blockquote — merge consecutive > lines
    if (line.startsWith("> ")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      blocks.push({ type: "quote", text: quoteLines.join(" ") });
      continue;
    }

    // Unordered list — merge consecutive - / * lines
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items = [];
      while (
        i < lines.length &&
        (lines[i].startsWith("- ") || lines[i].startsWith("* "))
      ) {
        items.push(lines[i].slice(2));
        i++;
      }
      blocks.push({ type: "list", items });
      continue;
    }

    // Paragraph — collect until blank line or special line
    const paragraphLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith(">") &&
      !lines[i].startsWith("- ") &&
      !lines[i].startsWith("* ") &&
      !lines[i].trimStart().startsWith("```")
    ) {
      paragraphLines.push(lines[i]);
      i++;
    }
    if (paragraphLines.length) {
      blocks.push({ type: "paragraph", text: paragraphLines.join(" ") });
    }
  }

  return blocks;
};
