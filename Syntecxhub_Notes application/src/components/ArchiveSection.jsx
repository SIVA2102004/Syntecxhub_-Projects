import React from 'react';
import { FiArchive } from 'react-icons/fi';
import NoteCard from './NoteCard';
import EmptyState from './EmptyState';

/**
 * ArchiveSection Component
 * 
 * Filters the notes array to show only archived notes.
 * If no archived notes exist, displays a contextual EmptyState.
 * Otherwise, renders a heading and a grid of NoteCards.
 * 
 * @param {array}    notes             - Full array of note objects
 * @param {function} onToggleArchive   - Callback to unarchive / archive a note
 * @param {function} onDelete          - Callback when delete is clicked
 * @param {function} onEdit            - Callback when edit is clicked
 * @param {function} onTogglePin       - Callback to toggle pin state
 * @param {function} onToggleFavorite  - Callback to toggle favorite state
 */
const ArchiveSection = ({
  notes,
  onToggleArchive,
  onDelete,
  onEdit,
  onTogglePin,
  onToggleFavorite,
}) => {
  // Filter to only archived notes
  const archivedNotes = notes.filter((note) => note.isArchived);

  // Empty state when no archived notes exist
  if (archivedNotes.length === 0) {
    return (
      <EmptyState message="No archived notes. Notes you archive will appear here." />
    );
  }

  return (
    <div>
      {/* Section heading */}
      <h4 className="d-flex align-items-center gap-2 mb-3">
        <FiArchive />
        Archived Notes
      </h4>

      {/* Grid of archived note cards */}
      <div className="notes-grid">
        {archivedNotes.map((note) => (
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
    </div>
  );
};

export default ArchiveSection;
