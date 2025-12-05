import { useContext } from "react";
import { NotesContext } from "../context/NotesContext";

export const useNotes = () => {
  const context = useContext(NotesContext);

  if (context === undefined) {
    throw new Error(
      "useNotes must be used within a NotesProvider. " +
      "Did you forget to wrap your app with <NotesProvider>?"
    );
  }

  return context;
};