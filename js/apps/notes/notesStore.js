import { notes as defaultNotes } from "./notesData.js";

export function getNotes() {
    return defaultNotes.map(note => ({ ...note }));
}

export function saveNotes(updatedNotes) {
    console.log("Notes are currently managed through notesData.js");
}