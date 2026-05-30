# 📝 NoteFlow — Smart Note Taking App

A beautiful, production-ready Notes application built with **React.js**, **Bootstrap 5**, and **React Toastify**. Features dark/light mode, markdown support, voice input, PDF/TXT export, and more.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)

---

## ✨ Features

### Core
- ✅ **Add, Edit, Delete** notes with full CRUD
- ✅ **Search** notes by title or content
- ✅ **Pin** important notes to the top
- ✅ **Character count** for note content
- ✅ **Confirmation popup** before deleting
- ✅ **Empty state** when no notes available
- ✅ **Creation date/time** displayed on each note

### Advanced
- 🌙 **Dark/Light mode** toggle with persistence
- 🎨 **Color labels** (8 colors) for visual organization
- 🏷️ **Categories/Tags** — Work, Personal, Ideas, Study, Health, Finance, Other
- 📄 **Export** notes as PDF or TXT
- 🎤 **Voice input** using Web Speech API
- ✍️ **Markdown support** with live preview
- 📦 **Archive** notes section
- ❤️ **Favorite** notes feature
- 🔔 **Toast notifications** for all actions
- 💾 **LocalStorage** — data persists across sessions

### React Hooks Used
| Hook | Purpose |
|------|---------|
| `useState` | Form fields, notes list, edit mode, search, UI states |
| `useRef` | Auto-focus input on load, focus invalid fields |
| `useEffect` | Persist to localStorage, load on refresh, sync theme |
| `useCallback` | Memoize event handlers for performance |

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** v18+ installed
- **npm** v9+ installed

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd notes-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The production files will be output to the `dist/` folder.

---

## 📁 Folder Structure

```
notes-app/
├── public/
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── index.css          # Global styles, CSS variables, themes
│   │       ├── components.css     # Component-specific styles
│   │       └── animations.css     # Keyframes & transitions
│   ├── components/
│   │   ├── Header.jsx             # App header with theme toggle
│   │   ├── Sidebar.jsx            # Navigation sidebar
│   │   ├── SearchBar.jsx          # Search input
│   │   ├── NoteForm.jsx           # Add/Edit form with voice & markdown
│   │   ├── NoteCard.jsx           # Individual note card
│   │   ├── NotesList.jsx          # Grid of note cards
│   │   ├── CategoryFilter.jsx     # Category filter pills
│   │   ├── DeleteModal.jsx        # Delete confirmation modal
│   │   ├── EmptyState.jsx         # Empty state display
│   │   └── ArchiveSection.jsx     # Archived notes view
│   ├── hooks/
│   │   ├── useLocalStorage.js     # Generic localStorage hook
│   │   └── useNotes.js            # Notes CRUD & state management
│   ├── utils/
│   │   ├── constants.js           # Colors, categories, defaults
│   │   ├── dateUtils.js           # Date formatting utilities
│   │   ├── markdownUtils.js       # Markdown parsing & sanitization
│   │   └── exportUtils.js         # PDF & TXT export functions
│   ├── pages/
│   │   └── Dashboard.jsx          # Main page component
│   ├── App.jsx                    # Root component with theme
│   └── main.jsx                   # Vite entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| Vite 6 | Build tool & dev server |
| Bootstrap 5 | Responsive CSS framework |
| React Toastify | Toast notifications |
| React Icons | Icon library (Feather) |
| marked | Markdown parser |
| DOMPurify | HTML sanitization |
| jsPDF | PDF generation |
| localStorage | Data persistence |
| Web Speech API | Voice input |

---

## 📝 Usage Tips

- **Markdown**: Use `**bold**`, `*italic*`, `# headings`, `` `code` ``, and more in your notes
- **Voice Input**: Click the 🎤 button to dictate your notes (Chrome recommended)
- **Pin Notes**: Click the 📌 icon to keep important notes at the top
- **Export**: Use the ⬇️ dropdown on any note to export as PDF or TXT
- **Search**: Search works across both title and content
- **Categories**: Organize notes with categories and filter from the sidebar

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).
