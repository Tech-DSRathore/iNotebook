import React, { useContext } from "react";
import noteContext from "../context/notes/noteContext";

const NoteItem = (props) => {
  const { deleteNote, editNote } = useContext(noteContext);
  const { note, updateNote } = props;

  const toggleImportant = () => {
    editNote(note._id, note.title, note.description, note.tag, !note.important);
  };

  return (
    <div className="col-md-3">
      <div
        className={`card my-3 position-relative ${note.important ? "border-danger border-2" : ""}`}
      >
        {note.important && (
          <span
            className="position-absolute top-0 end-0 badge bg-danger"
            style={{ borderRadius: "0 0.375rem 0 0.375rem", fontSize: "0.7rem" }}
          >
            IMPORTANT
          </span>
        )}

        <div className="card-body">
          <h5 className="card-title">{note.title}</h5>
          <p className="card-text">{note.description}</p>
          <span className="badge bg-secondary mb-2">{note.tag}</span>

          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-outline-warning" onClick={toggleImportant}
              title={note.important ? "Unmark important" : "Mark important"}>
              {note.important ? "⭐" : "☆"}
            </button>
            <button className="btn btn-sm btn-outline-primary" onClick={() => updateNote(note)}>
              Edit
            </button>
            <button className="btn btn-sm btn-outline-danger" onClick={() => deleteNote(note._id)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;