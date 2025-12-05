import React from "react";
import { useNavigate } from "react-router";
import type { Note } from "../../notes";

interface NoteCardProps {
  note: Note;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note }) => {
  const navigate = useNavigate();

  const colorClasses: Record<Note["color"], string> = {
    orange: "bg-orange-300 hover:bg-orange-400",
    yellow: "bg-yellow-300 hover:bg-yellow-400",
    pink: "bg-pink-300 hover:bg-pink-400",
    purple: "bg-purple-300 hover:bg-purple-400",
    green: "bg-green-300 hover:bg-green-400",
    cyan: "bg-cyan-300 hover:bg-cyan-400",
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const truncateContent = (content: string, maxLength: number = 150) => {
    if (content.length <= maxLength) return content;
    return content.slice(0, maxLength) + "...";
  };

  const handleCardClick = () => {
    navigate(`/notes/${note.id}`);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    navigate(`/notes/${note.id}/edit`);
  };

  return (
    <div
      onClick={handleCardClick}
      className={`
        ${colorClasses[note.color]}
        rounded-lg p-4 cursor-pointer
        transition-all duration-200
        shadow-md hover:shadow-lg
        relative
        break-inside-avoid
      `}
    >
      <div className="space-y-3">
        <h3 className="font-bold text-lg text-gray-900 leading-tight">
          {note.title}
        </h3>

        <p className="text-gray-800 text-sm leading-relaxed">
          {truncateContent(note.content)}
        </p>

        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {note.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block px-2 py-0.5 bg-white/40 backdrop-blur-sm rounded-full text-xs text-gray-800 font-medium"
              >
                {tag}
              </span>
            ))}
            {note.tags.length > 3 && (
              <span className="inline-block px-2 py-0.5 bg-white/40 backdrop-blur-sm rounded-full text-xs text-gray-800 font-medium">
                +{note.tags.length - 3}
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-gray-700 pt-2 border-t border-gray-900/10">
          <div className="flex flex-col gap-0.5">
            {note.noteDate && (
              <span className="font-medium">📅 {formatDate(note.noteDate)}</span>
            )}
            <span className="text-gray-600">
              Created: {formatDate(note.createdAt)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {note.isFavorite && (
              <span className="text-base" title="Favorite">
                ⭐
              </span>
            )}
            {note.isArchived && (
              <span className="text-base" title="Archived">
                📦
              </span>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={handleEditClick}
        className="
          absolute top-3 right-3
          w-8 h-8 
          bg-white/60 hover:bg-white/90
          backdrop-blur-sm
          rounded-full
          flex items-center justify-center
          transition-all duration-200
          shadow-sm hover:shadow-md
          group
        "
        title="Edit note"
      >
        <span className="text-sm group-hover:scale-110 transition-transform">
          ✏️
        </span>
      </button>
    </div>
  );
};