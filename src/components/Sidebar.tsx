import React from "react";
import { useNavigate } from "react-router";
import type { NoteColor } from "../notes";

interface SidebarProps {
  selectedColor: NoteColor | null;
  onColorSelect: (color: NoteColor | null) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  selectedColor,
  onColorSelect,
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();

  const availableColors: NoteColor[] = ["orange", "yellow", "pink", "purple", "green", "cyan"];

  const colorClasses: Record<NoteColor, string> = {
    orange: "bg-orange-300 hover:bg-orange-400",
    yellow: "bg-yellow-300 hover:bg-yellow-400",
    pink: "bg-pink-300 hover:bg-pink-400",
    purple: "bg-purple-300 hover:bg-purple-400",
    green: "bg-green-300 hover:bg-green-400",
    cyan: "bg-cyan-300 hover:bg-cyan-400",
  };

  const handleCreateNote = () => {
    navigate("/notes/create");
    onClose();
  };

  const handleColorClick = (color: NoteColor) => {
    if (selectedColor === color) {
      onColorSelect(null);
    } else {
      onColorSelect(color);
    }
  };

  return (
    <aside
      className={`
        fixed lg:static
        top-0 left-0 
        h-full
        w-20
        bg-white
        shadow-xl lg:shadow-none
        border-r border-gray-200
        flex flex-col items-center
        pt-4 pb-6 gap-6
        transition-transform duration-300 ease-in-out
        z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
    >
      <button
        onClick={onClose}
        className="lg:hidden absolute top-2 right-2 text-gray-400 hover:text-gray-700 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <button
        onClick={() => {
          navigate("/dashboard");
          onClose();
        }}
        className="text-sm font-bold text-gray-900 hover:text-gray-600 transition-colors mt-2"
      >
        Docket
      </button>

      <div className="w-12 h-px bg-gray-200"></div>

      <button
        onClick={handleCreateNote}
        className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white text-2xl shadow-lg hover:shadow-xl transition-all hover:scale-110"
        title="Create new note"
      >
        +
      </button>

      <div className="w-12 h-px bg-gray-200"></div>

      <div className="flex flex-col gap-3">
        {availableColors.map((color) => (
          <button
            key={color}
            onClick={() => handleColorClick(color)}
            className={`
              w-10 h-10 rounded-full
              ${colorClasses[color]}
              border-2
              ${selectedColor === color ? "border-gray-800 scale-110 shadow-lg" : "border-gray-300 hover:border-gray-400"}
              transition-all duration-200
            `}
            title={`Filter by ${color}`}
          />
        ))}
      </div>

      {selectedColor && (
        <>
          <div className="w-12 h-px bg-gray-200"></div>
          <button
            onClick={() => onColorSelect(null)}
            className="text-xs text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            Clear
          </button>
          </>
      )}
    </aside>
  );
};