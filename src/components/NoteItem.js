import React, { useContext } from "react";
import noteContext from "../context/notes/noteContext";

// Formats a date like: 11 Dec 2026, 12:30 pm
const formatDate = (value) =>
  new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

const NoteItem = (props) => {
  const { deleteNote, editNote } = useContext(noteContext);
  const { note, updateNote } = props;

  // 🆕 Created time (old notes don't have createdAt, so use date)
  const created = note.createdAt || note.date;
  // 🆕 Show "Updated" only if it was changed after it was created
  const wasUpdated =
    note.updatedAt && new Date(note.updatedAt) - new Date(created) > 1000;

  const toggleImportant = () => {
    editNote(note._id, note.title, note.description, note.tag, !note.important);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${note.title}"? This cannot be undone.`)) {
      deleteNote(note._id);
    }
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

          {/* 🆕 Date and time */}
          <div className="small text-body-secondary mb-2">
          <div className="small"><i>{formatDate(created)}</i></div>
            {wasUpdated && (
              <div className="text-primary">✏️ Updated: {formatDate(note.updatedAt)}</div>
            )}
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-outline-warning" onClick={toggleImportant}
              title={note.important ? "Unmark important" : "Mark important"}>
              {note.important ? "⭐" : "☆"}
            </button>
            <button className="btn btn-sm btn-outline-primary" onClick={() => updateNote(note)}>
              Edit
            </button>
            <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;