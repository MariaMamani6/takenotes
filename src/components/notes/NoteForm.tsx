import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { NoteColor, CreateNoteInput } from "../../notes";
import { useNotes } from "../../notes";
import { Button } from "../Button";

interface NoteFormProps {
  noteId?: string;
  mode: "create" | "edit";
}

export const NoteForm: React.FC<NoteFormProps> = ({ noteId, mode }) => {
  const navigate = useNavigate();
  const { createNote, updateNote, getNoteById } = useNotes();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState<NoteColor>("yellow");
  const [tags, setTags] = useState<string[]>([]);
  const [category, setCategory] = useState("Personal");
  const [isFavorite, setIsFavorite] = useState(false);
  const [isArchived, setIsArchived] = useState(false);
  const [noteDate, setNoteDate] = useState<string>("");
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (mode === "edit" && noteId) {
      const note = getNoteById(noteId);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setColor(note.color);
        setTags(note.tags);
        setCategory(note.category);
        setIsFavorite(note.isFavorite);
        setIsArchived(note.isArchived);
        
        if (note.noteDate) {
          const date = new Date(note.noteDate);
          const formattedDate = date.toISOString().split('T')[0];
          setNoteDate(formattedDate);
        }
      } else {
        console.error(`Note with id ${noteId} not found`);
        navigate("/dashboard");
      }
    }
  }, [mode, noteId, getNoteById, navigate]);

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    if (!content.trim()) {
      alert("Content is required");
      return;
    }

    const noteData: CreateNoteInput = {
      title: title.trim(),
      content: content.trim(),
      color,
      tags,
      category,
      isFavorite,
      isArchived,
      noteDate: noteDate ? new Date(noteDate).toISOString() : null,
    };

    if (mode === "create") {
      createNote(noteData);
      navigate("/dashboard");
    } else if (mode === "edit" && noteId) {
      updateNote({
        id: noteId,
        ...noteData,
      });
      navigate("/dashboard");
    }
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  const availableColors: NoteColor[] = [
    "orange",
    "yellow",
    "pink",
    "purple",
    "green",
    "cyan",
  ];

  const colorClasses: Record<NoteColor, string> = {
    orange: "bg-orange-200",
    yellow: "bg-yellow-200",
    pink: "bg-pink-200",
    purple: "bg-purple-200",
    green: "bg-green-200",
    cyan: "bg-cyan-200",
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold">
          {mode === "create" ? "Create Note" : "Edit Note"}
        </h1>
        <div className="flex gap-3">
          <Button variant="secondary" size="md" onClick={handleCancel}>
            Cancel
          </Button>
          <Button variant="primary" size="md" onClick={handleSubmit}>
            {mode === "create" ? "Create" : "Save"}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Note title..."
            required
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[200px] ${colorClasses[color]}`}
            placeholder="Write your note content here..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Color
          </label>
          <div className="flex gap-3">
            {availableColors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-10 h-10 rounded-full ${colorClasses[c]} border-2 ${
                  color === c
                    ? "border-gray-800 scale-110"
                    : "border-gray-300 hover:border-gray-500"
                } transition-all duration-200`}
                title={c}
              />
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="noteDate" className="block text-sm font-medium text-gray-700 mb-2">
            Date (Optional)
          </label>
          <input
            type="date"
            id="noteDate"
            value={noteDate}
            onChange={(e) => setNoteDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Set a date for this note (e.g., when the event occurred or when you plan to do something)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddTag();
                }
              }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add a tag..."
            />
            <Button type="button" variant="secondary" size="md" onClick={handleAddTag}>
              Add
            </Button>
          </div>
          
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Ideas">Ideas</option>
            <option value="Study">Study</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="space-y-3 pt-2">
          <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-gray-600 text-xl">📦</span>
              <span className="text-sm font-medium text-gray-700">Archived</span>
            </div>
            <div className="relative">
              <input
                type="checkbox"
                checked={isArchived}
                onChange={(e) => setIsArchived(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </div>
          </label>

          <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-gray-600 text-xl">⭐</span>
              <span className="text-sm font-medium text-gray-700">Favorite</span>
            </div>
            <div className="relative">
              <input
                type="checkbox"
                checked={isFavorite}
                onChange={(e) => setIsFavorite(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </div>
          </label>
        </div>
      </form>
    </div>
  );
};