import type React from "react";
import { useParams, useNavigate } from "react-router";
import { useNotes, type Note } from "../../../notes";
import { Button } from "../../../components/Button";

export const NoteDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getNoteById, deleteNote } = useNotes();

  const note = id ? getNoteById(id) : undefined;

  if (!note) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            Note not found
          </h2>
          <p className="text-gray-500 mb-6 max-w-md">
            The note you're looking for doesn't exist or was deleted.
          </p>
          <Button variant="primary" size="md" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const colorClasses: Record<Note["color"], string> = {
    orange: "bg-orange-300",
    yellow: "bg-yellow-300",
    pink: "bg-pink-300",
    purple: "bg-purple-300",
    green: "bg-green-300",
    cyan: "bg-cyan-300",
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDateOnly = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note? This action cannot be undone."
    );
    
    if (confirmed) {
      deleteNote(note.id);
      navigate("/dashboard");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <button
        onClick={() => navigate("/dashboard")}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <span className="text-xl">←</span>
        <span className="font-medium">Back to Dashboard</span>
      </button>

      <div className={`${colorClasses[note.color]} rounded-xl p-8 shadow-lg mb-6`}>
        <div className="flex items-start justify-between mb-6">
          <div className="flex gap-2 flex-wrap">
            {note.isFavorite && (
              <span 
                className="bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
              >
                ⭐ Favorite
              </span>
            )}
            {note.isArchived && (
              <span 
                className="bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
              >
                📦 Archived
              </span>
            )}
            {note.noteDate && (
              <span 
                className="bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1"
              >
                📅 {formatDateOnly(note.noteDate)}
              </span>
            )}
          </div>
          
          <span className="bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
            {note.category}
          </span>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
          {note.title}
        </h1>

        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {note.tags.map((tag: string) => (
              <span
                key={tag}
                className="bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-800 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6 mb-6">
          <p className="text-gray-900 text-base leading-relaxed whitespace-pre-wrap">
            {note.content}
          </p>
        </div>

        <div className="flex flex-col gap-1 text-sm text-gray-700 border-t border-gray-900/10 pt-4">
          <p>
            <span className="font-medium">Created:</span> {formatDate(note.createdAt)}
          </p>
          {note.updatedAt !== note.createdAt && (
            <p>
              <span className="font-medium">Last modified:</span> {formatDate(note.updatedAt)}
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        <Button variant="danger" size="md" onClick={handleDelete}>
          Delete Note
        </Button>
        <Button variant="primary" size="md" onClick={() => navigate(`/notes/${note.id}/edit`)}>
          Edit Note
        </Button>
      </div>
    </div>
  );
};