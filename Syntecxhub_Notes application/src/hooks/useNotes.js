/**
 * useNotes Hook
 * 
 * Central hook managing all note CRUD operations, search, filtering,
 * and state management. Uses useLocalStorage for persistence.
 * 
 * Manages: notes list, search query, editing state, active view,
 * active category, and loading state.
 */
import { useState, useEffect, useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

const useNotes = () => {
  // Persisted notes array in localStorage
  const [notes, setNotes] = useLocalStorage('noteflow-notes', []);

  // UI state management with useState
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [activeView, setActiveView] = useState('all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // Simulate loading state on mount
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // ─── CRUD Operations ────────────────────────────────────────

  /**
   * Add a new note or update an existing one
   * @param {Object} note - The note object to add/update
   */
  const addNote = useCallback((note) => {
    setNotes((prevNotes) => {
      // Check if we're updating an existing note
      const existingIndex = prevNotes.findIndex((n) => n.id === note.id);
      if (existingIndex !== -1) {
        // Update existing note
        const updatedNotes = [...prevNotes];
        updatedNotes[existingIndex] = { ...note, updatedAt: new Date().toISOString() };
        return updatedNotes;
      }
      // Add new note at the beginning
      return [{ ...note, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...prevNotes];
    });
    // Clear editing state after save
    setEditingNote(null);
  }, [setNotes]);

  /**
   * Update an existing note by ID
   * @param {Object} updatedNote - The note with updated fields
   */
  const updateNote = useCallback((updatedNote) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === updatedNote.id
          ? { ...updatedNote, updatedAt: new Date().toISOString() }
          : note
      )
    );
    setEditingNote(null);
  }, [setNotes]);

  /**
   * Delete a note by ID
   * @param {string} noteId - The ID of the note to delete
   */
  const deleteNote = useCallback((noteId) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
  }, [setNotes]);

  // ─── Toggle Operations ──────────────────────────────────────

  /**
   * Toggle pin status of a note
   * @param {string} noteId - The note ID to toggle
   */
  const togglePin = useCallback((noteId) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
      )
    );
  }, [setNotes]);

  /**
   * Toggle favorite status of a note
   * @param {string} noteId - The note ID to toggle
   */
  const toggleFavorite = useCallback((noteId) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === noteId ? { ...note, isFavorite: !note.isFavorite } : note
      )
    );
  }, [setNotes]);

  /**
   * Toggle archive status of a note
   * @param {string} noteId - The note ID to toggle
   */
  const toggleArchive = useCallback((noteId) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === noteId ? { ...note, isArchived: !note.isArchived } : note
      )
    );
  }, [setNotes]);

  // ─── Filtering & Search ─────────────────────────────────────

  /**
   * Get filtered notes based on active view, category, and search query.
   * Pinned notes always appear first in the results.
   */
  const getFilteredNotes = useCallback(() => {
    let filtered = [...notes];

    // Apply view filter
    switch (activeView) {
      case 'favorites':
        filtered = filtered.filter((note) => note.isFavorite && !note.isArchived);
        break;
      case 'archived':
        filtered = filtered.filter((note) => note.isArchived);
        break;
      default:
        // 'all' view shows non-archived notes
        filtered = filtered.filter((note) => !note.isArchived);
        break;
    }

    // Apply category filter (only if not 'All' and not in archived view)
    if (activeCategory !== 'All' && activeView !== 'archived') {
      filtered = filtered.filter((note) => note.category === activeCategory);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query)
      );
    }

    // Sort: pinned notes first, then by creation date (newest first)
    filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return filtered;
  }, [notes, activeView, activeCategory, searchQuery]);

  // ─── Edit Mode ──────────────────────────────────────────────

  /**
   * Set a note for editing
   * @param {Object} note - The note to edit
   */
  const startEditing = useCallback((note) => {
    setEditingNote(note);
  }, []);

  /**
   * Cancel the current edit operation
   */
  const cancelEditing = useCallback(() => {
    setEditingNote(null);
  }, []);

  // Return all state and operations
  return {
    // State
    notes,
    searchQuery,
    editingNote,
    activeView,
    activeCategory,
    loading,

    // Setters
    setSearchQuery,
    setActiveView,
    setActiveCategory,

    // CRUD
    addNote,
    updateNote,
    deleteNote,

    // Toggles
    togglePin,
    toggleFavorite,
    toggleArchive,

    // Filtering
    getFilteredNotes,

    // Edit mode
    startEditing,
    cancelEditing,
  };
};

export default useNotes;
