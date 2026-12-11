import React, { useContext, useEffect } from 'react';
import noteContext from '../context/notes/noteContext';
import NoteItem from './NoteItem';

export default function Notes() {
  const { notes, getNotes } = useContext(noteContext);

  useEffect(() => {
    getNotes();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="row my-3">
      {notes.length === 0 && <p>No notes to display.</p>}
      {notes.map((note) => (
        <NoteItem key={note._id} note={note} />
      ))}
    </div>
  );
}