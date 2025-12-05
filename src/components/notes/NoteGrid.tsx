import React from "react";
import type { Note } from "../../notes";
import { NoteCard } from "./NoteCard";

interface NoteGridProps {
  notes: Note[];
}
export const NoteGrid: React.FC<NoteGridProps> = ({ notes }) => {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-20 text-center">
        <div className="text-5xl sm:text-6xl mb-4">📝</div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-2">
          No notes yet
        </h2>
        <p className="text-gray-500 max-w-md text-sm sm:text-base px-4">
          Click the "+ New Note" button to create your first note
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
};