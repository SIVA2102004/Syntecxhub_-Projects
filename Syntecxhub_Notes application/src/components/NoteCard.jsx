import React, { useState } from 'react';
import {
  FiEdit2,
  FiMapPin,
  FiHeart,
  FiArchive,
  FiRotateCcw,
  FiDownload,
  FiTrash2,
  FiClock,
} from 'react-icons/fi';
import { timeAgo } from '../utils/dateUtils';
import { renderMarkdown } from '../utils/markdownUtils';
import { exportAsTXT, exportAsPDF } from '../utils/exportUtils';

/**
 * NoteCard Component
 * 
 * Renders a single note as a card with:
 *  - Optional color strip along the top/side
 *  - Title (truncated) with pin badge
 *  - Markdown-rendered content preview (truncated)
 *  - Metadata: relative time, category tag
 *  - Action buttons: edit, pin, favorite, archive/unarchive, export dropdown, delete
 * 
 * @param {object}   note              - The note data object
 * @param {function} onEdit            - Callback when edit is clicked
 * @param {function} onDelete          - Callback when delete is clicked
 * @param {function} onTogglePin       - Callback to toggle pin state (receives note.id)
 * @param {function} onToggleFavorite  - Callback to toggle favorite state (receives note.id)
 * @param {function} onToggleArchive   - Callback to toggle archive state (receives note.id)
 */
const NoteCard = ({
  note,
  onEdit,
  onDelete,
  onTogglePin,
  onToggleFavorite,
  onToggleArchive,
}) => {
  // Local state to control the export dropdown visibility
  const [showExportMenu, setShowExportMenu] = useState(false);

  /** Truncate a string to maxLen characters, appending '…' if clipped */
  const truncate = (str, maxLen) =>
    str && str.length > maxLen ? `${str.substring(0, maxLen)}…` : str;

  return (
    <div className="note-card animate-fade-in">
      {/* ── Color strip (hidden for transparent notes) ── */}
      {note.color && note.color !== 'transparent' && (
        <div className="color-strip" style={{ backgroundColor: note.color }} />
      )}

      {/* ── Title row ── */}
      <div className="note-title">
        {note.isPinned && <FiMapPin className="pin-badge" />}
        {truncate(note.title, 50)}
      </div>

      {/* ── Content preview (markdown rendered, truncated to 200 chars) ── */}
      {note.content && (
        <div className="note-content">
          <div
            className="markdown-preview"
            dangerouslySetInnerHTML={{
              __html: renderMarkdown(truncate(note.content, 200)),
            }}
          />
        </div>
      )}

      {/* ── Meta & actions ── */}
      <div className="note-meta">
        {/* Left side: date + category */}
        <div className="d-flex align-items-center gap-2">
          <span className="d-flex align-items-center gap-1 text-muted" style={{ fontSize: '0.8rem' }}>
            <FiClock size={12} />
            {timeAgo(note.createdAt)}
          </span>
          <span className="category-tag">{note.category}</span>
        </div>

        {/* Right side: action buttons */}
        <div className="note-actions">
          {/* Edit */}
          <button
            className="btn btn-sm"
            onClick={() => onEdit(note)}
            aria-label="Edit note"
            title="Edit"
          >
            <FiEdit2 />
          </button>

          {/* Pin / Unpin */}
          <button
            className="btn btn-sm"
            onClick={() => onTogglePin(note.id)}
            aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
            title={note.isPinned ? 'Unpin' : 'Pin'}
            style={note.isPinned ? { color: 'var(--primary)' } : {}}
          >
            <FiMapPin />
          </button>

          {/* Favorite / Unfavorite */}
          <button
            className="btn btn-sm"
            onClick={() => onToggleFavorite(note.id)}
            aria-label={note.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            title={note.isFavorite ? 'Unfavorite' : 'Favorite'}
            style={note.isFavorite ? { color: 'var(--danger)' } : {}}
          >
            <FiHeart />
          </button>

          {/* Archive / Unarchive */}
          <button
            className="btn btn-sm"
            onClick={() => onToggleArchive(note.id)}
            aria-label={note.isArchived ? 'Unarchive note' : 'Archive note'}
            title={note.isArchived ? 'Unarchive' : 'Archive'}
          >
            {note.isArchived ? <FiRotateCcw /> : <FiArchive />}
          </button>

          {/* Export dropdown (Bootstrap) */}
          <div className="dropdown d-inline-block">
            <button
              className="btn btn-sm"
              onClick={() => setShowExportMenu((prev) => !prev)}
              aria-label="Export note"
              title="Export"
              aria-expanded={showExportMenu}
            >
              <FiDownload />
            </button>

            {showExportMenu && (
              <ul className="dropdown-menu show" style={{ minWidth: '140px' }}>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      exportAsTXT(note);
                      setShowExportMenu(false);
                    }}
                  >
                    Export as TXT
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      exportAsPDF(note);
                      setShowExportMenu(false);
                    }}
                  >
                    Export as PDF
                  </button>
                </li>
              </ul>
            )}
          </div>

          {/* Delete */}
          <button
            className="btn btn-sm danger"
            onClick={() => onDelete(note)}
            aria-label="Delete note"
            title="Delete"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
