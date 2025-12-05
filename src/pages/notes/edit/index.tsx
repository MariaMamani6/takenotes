import type React from "react";
import { useParams } from "react-router";
import { NoteForm } from "../../../components/notes";

export const NoteEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <NoteForm mode="edit" noteId={id} />
    </div>
  );
};