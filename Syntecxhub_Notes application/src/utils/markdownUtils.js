/* ==========================================================================
   Markdown Utilities — markdownUtils.js
   Safe Markdown-to-HTML rendering for note content.
   Uses `marked` for parsing and `DOMPurify` for XSS sanitization.
   ========================================================================== */

import { marked } from 'marked';
import DOMPurify from 'dompurify';

/* --------------------------------------------------------------------------
   Configure marked
   - breaks : Convert single newlines (\n) into <br> tags
   - gfm    : Enable GitHub Flavored Markdown (tables, strikethrough, etc.)
   -------------------------------------------------------------------------- */
marked.setOptions({
  breaks: true,
  gfm: true,
});

/**
 * renderMarkdown
 * Converts raw Markdown text into sanitized HTML that is safe to inject via
 * dangerouslySetInnerHTML.
 *
 * @param   {string} text — Raw Markdown string
 * @returns {string} Sanitized HTML string (empty string when input is falsy)
 *
 * @example
 *   renderMarkdown('**bold** and _italic_')
 *   // → "<p><strong>bold</strong> and <em>italic</em></p>"
 */
export function renderMarkdown(text) {
  // Return early for empty / undefined / null input
  if (!text) return '';

  // Parse Markdown → raw HTML
  const rawHtml = marked.parse(text);

  // Sanitize to strip any potentially dangerous tags / attributes
  const cleanHtml = DOMPurify.sanitize(rawHtml);

  return cleanHtml;
}
