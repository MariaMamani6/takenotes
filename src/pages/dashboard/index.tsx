import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useNotes, type NoteColor } from "../../notes";
import { NoteGrid } from "../../components/notes";
import { Sidebar } from "../../components/Sidebar";
import { Button } from "../../components/Button";

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { notes, isLoading } = useNotes();
  const [selectedColor, setSelectedColor] = useState<NoteColor | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredNotes = selectedColor
    ? notes.filter((note) => note.color === selectedColor)
    : notes;

  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      <Sidebar 
        selectedColor={selectedColor} 
        onColorSelect={setSelectedColor}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div 
        className={`
          flex-1 flex flex-col min-w-0
          transition-transform duration-300 ease-in-out
          lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-20' : 'translate-x-0'}
        `}
      >
        <header className="bg-white shadow-sm border-b">
          <div className="px-4 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden flex-shrink-0 p-2 -ml-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 truncate">
                Notes Dashboard
              </h1>
            </div>

            <div className="flex-shrink-0 flex gap-2">
              <Button variant="secondary" size="sm">
                Dashboard
              </Button>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => navigate("/notes/create")}
              >
                <span className="hidden sm:inline">+ New Note</span>
                <span className="sm:hidden">+</span>
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="text-4xl mb-4">⏳</div>
                  <p className="text-gray-600">Loading notes...</p>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    Your Notes
                    {selectedColor && (
                      <span className="text-lg sm:text-xl font-normal text-gray-600 ml-2">
                        ({selectedColor})
                      </span>
                    )}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {filteredNotes.length === 0 && selectedColor
                      ? `No ${selectedColor} notes found. Try a different filter.`
                      : filteredNotes.length === 0
                      ? "Start by creating your first note"
                      : `Showing ${filteredNotes.length} ${filteredNotes.length === 1 ? "note" : "notes"}`}
                  </p>
                </div>

                <NoteGrid notes={filteredNotes} />
              </>
            )}
          </div>
        </main>

        <footer className="bg-white border-t">
          <div className="px-4 py-4 text-center text-xs text-gray-600">
            <p>&copy; 2025 Take Notes. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};