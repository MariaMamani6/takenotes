export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  tags: string[];
  category: string;
  isFavorite: boolean;
  isArchived: boolean;
  noteDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export type NoteColor = 
  | "orange"   
  | "yellow"   
  | "pink"     
  | "purple"   
  | "green"    
  | "cyan";    

export type CreateNoteInput = Omit<Note, "id" | "createdAt" | "updatedAt">;

export type UpdateNoteInput = Partial<Omit<Note, "id" | "createdAt">> & {
  id: string; 
};