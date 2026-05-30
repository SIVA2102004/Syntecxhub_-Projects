import React from 'react';
import NoteCard from './NoteCard';
import EmptyState from './EmptyState';

/**
 * NotesList Component
 * 
 * Renders a responsive grid of NoteCard components.
 * Handles three states:
 *  1. Loading — displays 6 skeleton placeholder cards
 *  2. Empty   — displays the EmptyState component
 *  3. Populated — maps each note to a NoteCard
 * 
 * @param {array}    notes             - Array of note objects to display
 * @param {function} onEdit            - Passed through to NoteCard
 * @param {function} onDelete          - Passed through to NoteCard
 * @param {function} onTogglePin       - Passed through to NoteCard
 * @param {function} onToggleFavorite  - Passed through to NoteCard
 * @param {function} onToggleArchive   - Passed through to NoteCard
 * @param {boolean}  loading           - Whether notes are still being loaded
 */
const NotesList = ({
  notes,
  onEdit,
  onDelete,
  onTogglePin,
  onToggleFavorite,
  onToggleArchive,
  loading,
}) => {
  // ── Loading skeleton ──
  if (loading) {
    return (
      <div className="notes-grid">
        {/* Render 6 skeleton cards as loading placeholders */}
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="skeleton skeleton-card" />
        ))}
      </div>
    );
  }

  // ── Empty state ──
  if (!notes || notes.length === 0) {
    return <EmptyState />;
  }

  // ── Notes grid ──
  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
          onToggleFavorite={onToggleFavorite}
          onToggleArchive={onToggleArchive}
        />
      ))}
    </div>
  );
};

export default NotesList;
