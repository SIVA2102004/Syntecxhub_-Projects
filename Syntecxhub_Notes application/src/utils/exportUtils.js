/* ==========================================================================
   Export Utilities — exportUtils.js
   Functions to download a note as a .txt or .pdf file.
   ========================================================================== */

import jsPDF from 'jspdf';

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

/**
 * sanitizeFilename
 * Replaces any character that is not alphanumeric, a hyphen, or an
 * underscore with an underscore — producing a safe, cross-platform filename.
 *
 * @param   {string} name — Raw filename string (usually the note title)
 * @returns {string} Sanitized filename
 */
function sanitizeFilename(name) {
  return name.replace(/[^a-zA-Z0-9-_]/g, '_');
}

/* --------------------------------------------------------------------------
   exportAsTXT
   -------------------------------------------------------------------------- */

/**
 * exportAsTXT
 * Builds a plain-text representation of a note, creates a Blob, and
 * triggers a browser download as a .txt file.
 *
 * @param {Object} note — Note object with title, content, category, createdAt
 */
export function exportAsTXT(note) {
  // Format the creation date for the header
  const dateStr = note.createdAt
    ? new Date(note.createdAt).toLocaleString()
    : 'Unknown date';

  // Compose the plain-text content
  const text = [
    note.title || 'Untitled Note',
    `Date: ${dateStr}`,
    `Category: ${note.category || 'Other'}`,
    '────────────────────────────────────',
    note.content || '',
  ].join('\n');

  // Create a Blob and an invisible download link
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${sanitizeFilename(note.title || 'note')}.txt`;

  // Append, click, clean up
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* --------------------------------------------------------------------------
   exportAsPDF
   -------------------------------------------------------------------------- */

/**
 * exportAsPDF
 * Generates a single-page PDF of the note using jsPDF and triggers a
 * browser download.
 *
 * @param {Object} note — Note object with title, content, category, createdAt
 */
export function exportAsPDF(note) {
  // Create a new A4 PDF document
  const doc = new jsPDF();

  // Format the creation date
  const dateStr = note.createdAt
    ? new Date(note.createdAt).toLocaleString()
    : 'Unknown date';

  // --- Title (large, bold) ---
  doc.setFontSize(18);
  doc.text(note.title || 'Untitled Note', 20, 30);

  // --- Date ---
  doc.setFontSize(10);
  doc.text(`Date: ${dateStr}`, 20, 42);

  // --- Category ---
  doc.setFontSize(10);
  doc.text(`Category: ${note.category || 'Other'}`, 20, 50);

  // --- Separator line ---
  doc.setDrawColor(200, 200, 200);
  doc.line(20, 55, 190, 55);

  // --- Content (wrapped to fit page width) ---
  doc.setFontSize(12);
  const maxWidth = 170; // points available between left (20) and right margins
  const contentLines = doc.splitTextToSize(note.content || '', maxWidth);
  doc.text(contentLines, 20, 65);

  // Trigger download
  doc.save(`${sanitizeFilename(note.title || 'note')}.pdf`);
}
