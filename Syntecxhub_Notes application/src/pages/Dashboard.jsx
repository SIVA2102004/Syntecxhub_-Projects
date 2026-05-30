/**
 * Dashboard Page
 * 
 * Main page component that composes all UI components together.
 * Manages the overall layout with sidebar, header, and main content area.
 * Handles delete confirmation modal and toast notifications.
 */
import { useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import useNotes from '../hooks/useNotes';
import { CATEGORIES } from '../utils/constants';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import NoteForm from '../components/NoteForm';
import NotesList from '../components/NotesList';
import CategoryFilter from '../components/CategoryFilter';
import DeleteModal from '../components/DeleteModal';

const Dashboard = ({ darkMode, toggleDarkMode }) => {
  // Notes hook - central state management
  const {
    notes,
    searchQuery,
    editingNote,
    activeView,
    activeCategory,
    loading,
    setSearchQuery,
    setActiveView,
    setActiveCategory,
    addNote,
    deleteNote,
    togglePin,
    toggleFavorite,
    toggleArchive,
    getFilteredNotes,
    startEditing,
    cancelEditing,
  } = useNotes();

  // Sidebar state for mobile
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Delete confirmation modal state
  const [deleteModal, setDeleteModal] = useState({ show: false, note: null });

  // ─── Handlers ───────────────────────────────────────────────

  /**
   * Handle note submission (add or update)
   */
  const handleSubmitNote = useCallback((note) => {
    const isEditing = !!editingNote;
    addNote(note);

    // Show success toast
    if (isEditing) {
      toast.success('Note updated successfully! ✏️', {
        position: 'bottom-right',
        autoClose: 2500,
      });
    } else {
      toast.success('Note created successfully! 🎉', {
        position: 'bottom-right',
        autoClose: 2500,
      });
    }
  }, [addNote, editingNote]);

  /**
   * Initiate delete process - show confirmation modal
   */
  const handleDeleteRequest = useCallback((note) => {
    setDeleteModal({ show: true, note });
  }, []);

  /**
   * Confirm and execute note deletion
   */
  const handleConfirmDelete = useCallback(() => {
    if (deleteModal.note) {
      deleteNote(deleteModal.note.id);
      toast.error('Note deleted! 🗑️', {
        position: 'bottom-right',
        autoClose: 2500,
      });
    }
    setDeleteModal({ show: false, note: null });
  }, [deleteModal.note, deleteNote]);

  /**
   * Cancel delete operation
   */
  const handleCancelDelete = useCallback(() => {
    setDeleteModal({ show: false, note: null });
  }, []);

  /**
   * Handle pin toggle with toast feedback
   */
  const handleTogglePin = useCallback((noteId) => {
    const note = notes.find((n) => n.id === noteId);
    togglePin(noteId);
    toast.info(note?.isPinned ? 'Note unpinned 📌' : 'Note pinned! 📌', {
      position: 'bottom-right',
      autoClose: 2000,
    });
  }, [notes, togglePin]);

  /**
   * Handle favorite toggle with toast feedback
   */
  const handleToggleFavorite = useCallback((noteId) => {
    const note = notes.find((n) => n.id === noteId);
    toggleFavorite(noteId);
    toast.info(note?.isFavorite ? 'Removed from favorites' : 'Added to favorites! ❤️', {
      position: 'bottom-right',
      autoClose: 2000,
    });
  }, [notes, toggleFavorite]);

  /**
   * Handle archive toggle with toast feedback
   */
  const handleToggleArchive = useCallback((noteId) => {
    const note = notes.find((n) => n.id === noteId);
    toggleArchive(noteId);
    toast.info(note?.isArchived ? 'Note restored! 📂' : 'Note archived! 📦', {
      position: 'bottom-right',
      autoClose: 2000,
    });
  }, [notes, toggleArchive]);

  /**
   * Toggle mobile sidebar
   */
  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  /**
   * Close mobile sidebar
   */
  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  /**
   * Handle view change from sidebar and close mobile sidebar
   */
  const handleSetActiveView = useCallback((view) => {
    setActiveView(view);
    setActiveCategory('All');
    closeSidebar();
  }, [setActiveView, setActiveCategory, closeSidebar]);

  // Get filtered notes based on current state
  const filteredNotes = getFilteredNotes();

  // ─── View Title ─────────────────────────────────────────────
  const getViewTitle = () => {
    switch (activeView) {
      case 'favorites': return '❤️ Favorite Notes';
      case 'archived': return '📦 Archived Notes';
      default:
        if (activeCategory !== 'All') return `🏷️ ${activeCategory}`;
        return '📝 All Notes';
    }
  };

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <Sidebar
        activeView={activeView}
        setActiveView={handleSetActiveView}
        categories={CATEGORIES}
        notes={notes}
        isOpen={sidebarOpen}
        closeSidebar={closeSidebar}
      />

      {/* Main Content Area */}
      <div className="main-content-wrapper" style={{ flex: 1, minHeight: '100vh' }}>
        {/* Header */}
        <Header
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          toggleSidebar={toggleSidebar}
        />

        <main className="main-content">
          {/* Search Bar */}
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          {/* Note Form (only show in non-archive view) */}
          {activeView !== 'archived' && (
            <NoteForm
              onSubmit={handleSubmitNote}
              editingNote={editingNote}
              onCancelEdit={cancelEditing}
            />
          )}

          {/* View Title */}
          <h4 className="mb-3" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {getViewTitle()}
          </h4>

          {/* Category Filter (only in 'all' view) */}
          {activeView === 'all' && (
            <CategoryFilter
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              categories={CATEGORIES}
            />
          )}

          {/* Notes List */}
          <NotesList
            notes={filteredNotes}
            onEdit={startEditing}
            onDelete={handleDeleteRequest}
            onTogglePin={handleTogglePin}
            onToggleFavorite={handleToggleFavorite}
            onToggleArchive={handleToggleArchive}
            loading={loading}
          />
        </main>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        show={deleteModal.show}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        noteTitle={deleteModal.note?.title || ''}
      />
    </div>
  );
};

export default Dashboard;
