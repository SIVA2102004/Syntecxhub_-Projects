import React, { useState, useRef, useEffect } from 'react';
import {
  FiPlus,
  FiCheck,
  FiX,
  FiMic,
  FiEye,
  FiEyeOff,
} from 'react-icons/fi';
import { NOTE_COLORS, CATEGORIES, MAX_TITLE_LENGTH, MAX_CONTENT_LENGTH } from '../utils/constants';
import { renderMarkdown } from '../utils/markdownUtils';

/**
 * NoteForm Component
 * 
 * Handles both creating new notes and editing existing ones.
 * Features:
 *  - Title & content fields with character limits
 *  - Color picker (dot palette)
 *  - Category dropdown
 *  - Live Markdown preview toggle
 *  - Voice-to-text input via the Web Speech API
 *  - Submit / Cancel actions
 * 
 * @param {function}     onSubmit     - Callback receiving the completed note object
 * @param {object|null}  editingNote  - Note object to edit, or null for new note mode
 * @param {function}     onCancelEdit - Callback to cancel editing mode
 */
const NoteForm = ({ onSubmit, editingNote, onCancelEdit }) => {
  // ── Form state ──
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('transparent');
  const [category, setCategory] = useState('Other');
  const [showPreview, setShowPreview] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  // ── Refs ──
  const titleRef = useRef(null);            // Auto-focus on title input
  const recognitionRef = useRef(null);       // Persist SpeechRecognition instance

  /**
   * When editingNote changes, either populate the form with existing data
   * or reset it for a new note.
   */
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || '');
      setContent(editingNote.content || '');
      setColor(editingNote.color || 'transparent');
      setCategory(editingNote.category || 'Other');
    } else {
      // Reset form for new note
      setTitle('');
      setContent('');
      setColor('transparent');
      setCategory('Other');
      setShowPreview(false);
      // Focus the title input when switching to create mode
      if (titleRef.current) {
        titleRef.current.focus();
      }
    }
  }, [editingNote]);

  // Auto-focus title input on initial mount
  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  }, []);

  /**
   * Validates and submits the note.
   * - Title is required.
   * - Builds a note object with appropriate id and timestamps.
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Title is required
    if (!title.trim()) {
      if (titleRef.current) {
        titleRef.current.focus();
      }
      return;
    }

    const note = {
      id: editingNote ? editingNote.id : Date.now().toString(),
      title: title.trim(),
      content,
      color,
      category,
      isPinned: editingNote ? editingNote.isPinned : false,
      isFavorite: editingNote ? editingNote.isFavorite : false,
      isArchived: editingNote ? editingNote.isArchived : false,
      createdAt: editingNote ? editingNote.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSubmit(note);

    // Reset form after submission
    setTitle('');
    setContent('');
    setColor('transparent');
    setCategory('Other');
    setShowPreview(false);
  };

  /**
   * Toggles voice input using the Web Speech API.
   * If already recording, stops the recognition; otherwise starts it.
   */
  const handleVoiceInput = () => {
    // If currently recording, stop it
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    // Check for browser support
    const SpeechRecognition =
      window.webkitSpeechRecognition || window.SpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in your browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    // Append recognised transcript to the content
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setContent((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onerror = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
  };

  return (
    <div className="note-form animate-fade-in">
      <form onSubmit={handleSubmit}>

        {/* ── Title input ── */}
        <input
          ref={titleRef}
          type="text"
          className="form-control mb-3"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={MAX_TITLE_LENGTH}
          aria-label="Note title"
        />

        {/* ── Content textarea ── */}
        <textarea
          className="form-control mb-2"
          rows={4}
          placeholder="Write your note... (Markdown supported)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={MAX_CONTENT_LENGTH}
          aria-label="Note content"
        />

        {/* Character count indicator */}
        <div className="d-flex justify-content-end mb-3">
          <span className="char-count">
            {content.length} / {MAX_CONTENT_LENGTH}
          </span>
        </div>

        {/* ── Options row: color picker, category, preview toggle, voice ── */}
        <div className="d-flex flex-wrap align-items-center gap-3 mb-3">

          {/* Color picker */}
          <div className="color-picker d-flex align-items-center gap-2">
            <label className="mb-0">Color:</label>
            {NOTE_COLORS.map((c) => (
              <span
                key={c.name}
                className={`color-dot ${color === c.hex ? 'active' : ''}`}
                style={{ backgroundColor: c.hex === 'transparent' ? '#e0e0e0' : c.hex }}
                onClick={() => setColor(c.hex)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setColor(c.hex)}
                aria-label={`Select color ${c.name}`}
              />
            ))}
          </div>

          {/* Category dropdown */}
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Select category"
            style={{ width: 'auto' }}
          >
            {CATEGORIES.filter((cat) => cat !== 'All').map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Markdown preview toggle */}
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setShowPreview((prev) => !prev)}
            aria-label={showPreview ? 'Hide preview' : 'Show preview'}
          >
            {showPreview ? <FiEyeOff /> : <FiEye />}
            <span className="ms-1">{showPreview ? 'Hide Preview' : 'Preview'}</span>
          </button>

          {/* Voice input button */}
          <button
            type="button"
            className={`voice-btn btn btn-sm ${isRecording ? 'recording' : ''}`}
            onClick={handleVoiceInput}
            aria-label={isRecording ? 'Stop recording' : 'Start voice input'}
          >
            <FiMic />
          </button>
        </div>

        {/* ── Markdown preview panel ── */}
        {showPreview && (
          <div
            className="markdown-preview mb-3 p-3 border rounded"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
          />
        )}

        {/* ── Action buttons ── */}
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary-custom">
            {editingNote ? (
              <>
                <FiCheck className="me-1" /> Update Note
              </>
            ) : (
              <>
                <FiPlus className="me-1" /> Add Note
              </>
            )}
          </button>

          {/* Cancel button only shown when editing */}
          {editingNote && (
            <button
              type="button"
              className="btn btn-secondary-custom"
              onClick={onCancelEdit}
            >
              <FiX className="me-1" /> Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
