import React, { useContext, useState } from "react";
import noteContext from "../context/notes/noteContext";

const AddNote = () => {
  const { addNote } = useContext(noteContext);
  const [note, setNote] = useState({
    title: "",
    description: "",
    tag: "",
    important: false,
  });

  const handleClick = (e) => {
    e.preventDefault();
    addNote(note.title, note.description, note.tag, note.important);
    setNote({ title: "", description: "", tag: "", important: false });
  };

  // Works for text inputs AND the checkbox
  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNote({ ...note, [name]: type === "checkbox" ? checked : value });
  };

  return (
    <div className="container my-3">
      <h2>Add a Note</h2>
      <form className="my-3">
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input type="text" className="form-control" id="title" name="title"
            value={note.title} onChange={onChange} minLength={3} required />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <input type="text" className="form-control" id="description" name="description"
            value={note.description} onChange={onChange} minLength={5} required />
        </div>
        <div className="mb-3">
          <label htmlFor="tag" className="form-label">Tag</label>
          <input type="text" className="form-control" id="tag" name="tag"
            value={note.tag} onChange={onChange} />
        </div>

        <div className="form-check form-switch mb-3">
          <input className="form-check-input" type="checkbox" role="switch"
            id="important" name="important"
            checked={note.important} onChange={onChange} />
          <label className="form-check-label" htmlFor="important">
            Mark as important
          </label>
        </div>

        <button
          disabled={note.title.length < 3 || note.description.length < 5}
          type="submit" className="btn btn-primary" onClick={handleClick}>
          Add Note
        </button>
      </form>
    </div>
  );
};

export default AddNote;