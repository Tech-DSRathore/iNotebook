import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {const host = process.env.REACT_APP_API_URL || "http://localhost:5000";
  const [notes, setNotes] = useState([]);

  // Get all notes
  const getNotes = async () => {
    try {
      const response = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
      });
      if (!response.ok) return;
      const json = await response.json();
      setNotes(json);
    } catch (error) {
      console.error("Could not fetch notes:", error.message);
    }
  };

  // Add a note
  const addNote = async (title, description, tag, important) => {
    const response = await fetch(`${host}/api/notes/addnote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("token"),
      },
      body: JSON.stringify({ title, description, tag, important }),
    });
    if (!response.ok) return;
    const note = await response.json();
    setNotes(notes.concat(note));
  };

  // Delete a note
  const deleteNote = async (id) => {
    const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("token"),
      },
    });
    if (!response.ok) return;
    setNotes(notes.filter((note) => note._id !== id));
  };

  // Edit a note (also used for the ⭐ toggle)
  // Edit a note (also used for the ⭐ toggle)
  const editNote = async (id, title, description, tag, important) => {
    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("token"),
      },
      body: JSON.stringify({ title, description, tag, important }),
    });
    if (!response.ok) return;

    const json = await response.json();
    setNotes(
      notes.map((note) => (note._id === id ? json.note : note))
    );
  };

  return (
    <NoteContext.Provider value={{ notes, getNotes, addNote, deleteNote, editNote }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;