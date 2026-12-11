import { useState } from 'react';
import NoteContext from './noteContext';

const host = "http://localhost:5000";

const NoteState = (props) => {
  const [notes, setNotes] = useState([]);

  // Get all notes of the logged-in user
  const getNotes = async () => {
    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('token'),
      },
    });
    const json = await response.json();
    if (response.ok) {
      setNotes(json);
    } else {
      console.error(json);
    }
  };

  // Add a note
  const addNote = async (title, description, tag) => {
    const response = await fetch(`${host}/api/notes/addnote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('token'),
      },
      body: JSON.stringify({ title, description, tag }),
    });
    const json = await response.json();
    if (response.ok) {
      setNotes(notes.concat(json));   // show it ONLY if the server saved it
    } else {
      console.error(json);
      alert("Note was not saved. Check the console for the reason.");
    }
  };

  return (
    <NoteContext.Provider value={{ notes, getNotes, addNote }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;