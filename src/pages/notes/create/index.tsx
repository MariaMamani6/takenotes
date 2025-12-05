import type React from "react";
import { NoteForm } from "../../../components/notes";

export const NoteCreatePage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <NoteForm mode="create" />
    </div>
  );
};