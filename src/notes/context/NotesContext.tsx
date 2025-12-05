import React, { createContext, useCallback, useEffect, useState } from "react";
import type { Note, CreateNoteInput, UpdateNoteInput } from "../types/note.types";

interface NotesContextValue {
  notes: Note[];
  
  createNote: (input: CreateNoteInput) => Note;
  updateNote: (input: UpdateNoteInput) => Note | null;
  deleteNote: (id: string) => boolean;
  getNoteById: (id: string) => Note | undefined;
  
  isLoading: boolean;
}

export const NotesContext = createContext<NotesContextValue | undefined>(undefined);

interface NotesProviderProps {
  children: React.ReactNode;
}

const STORAGE_KEY = "take-notes-app-data";

export const NotesProvider: React.FC<NotesProviderProps> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadNotes = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setNotes(parsed);
        }
      } catch (error) {
        console.error("Error loading notes from localStorage:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadNotes();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      } catch (error) {
        console.error("Error saving notes to localStorage:", error);
      }
    }
  }, [notes, isLoading]);

  const createNote = useCallback((input: CreateNoteInput): Note => {
    const newNote: Note = {
      ...input,
      id: `note-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes((prev) => [newNote, ...prev]);
    
    return newNote;
  }, []);

  const updateNote = useCallback((input: UpdateNoteInput): Note | null => {
    let updatedNote: Note | null = null;

    setNotes((prev) =>
      prev.map((note) => {
        if (note.id === input.id) {
          updatedNote = {
            ...note,
            ...input,
            updatedAt: new Date().toISOString(),
          };
          return updatedNote;
        }
        return note;
      })
    );

    return updatedNote;
  }, []);

  const deleteNote = useCallback((id: string): boolean => {
    let deleted = false;

    setNotes((prev) => {
      const filtered = prev.filter((note) => note.id !== id);
      deleted = filtered.length < prev.length;
      return filtered;
    });

    return deleted;
  }, []);

  const getNoteById = useCallback(
    (id: string): Note | undefined => {
      return notes.find((note) => note.id === id);
    },
    [notes]
  );

  const value: NotesContextValue = {
    notes,
    createNote,
    updateNote,
    deleteNote,
    getNoteById,
    isLoading,
  };

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
};