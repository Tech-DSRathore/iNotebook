import React, { useContext, useEffect, useRef, useState } from "react";
import noteContext from "../context/notes/noteContext";
import NoteItem from "./NoteItem";

const Notes = () => {
  const { notes, getNotes, editNote } = useContext(noteContext);

  useEffect(() => {
    getNotes();
    // eslint-disable-next-line
  }, []);

  const ref = useRef(null);
  const refClose = useRef(null);
  const [note, setNote] = useState({
    id: "", etitle: "", edescription: "", etag: "", eimportant: false,
  });

  // 🆕 1: search + tag filter state
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const updateNote = (currentNote) => {
    ref.current.click();
    setNote({
      id: currentNote._id,
      etitle: currentNote.title,
      edescription: currentNote.description,
      etag: currentNote.tag,
      eimportant: !!currentNote.important,
    });
  };

  const handleClick = () => {
    editNote(note.id, note.etitle, note.edescription, note.etag, note.eimportant);
    refClose.current.click();
  };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNote({ ...note, [name]: type === "checkbox" ? checked : value });
  };

  // Important notes first, then newest first
  const sortedNotes = [...notes].sort(
    (a, b) =>
      Number(!!b.important) - Number(!!a.important) ||
      new Date(b.date) - new Date(a.date)
  );

  // 🆕 2: unique tags for the dropdown + filtered list
  const tags = ["All", ...new Set(notes.map((n) => n.tag || "General"))];

  const filteredNotes = sortedNotes.filter((n) => {
    const text = search.toLowerCase();
    const matchesSearch =
      n.title.toLowerCase().includes(text) ||
      n.description.toLowerCase().includes(text);
    const matchesTag = selectedTag === "All" || (n.tag || "General") === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <>
      <button ref={ref} type="button" className="btn btn-primary d-none"
        data-bs-toggle="modal" data-bs-target="#editModal">
        Launch edit modal
      </button>

      <div className="modal fade" id="editModal" tabIndex="-1"
        aria-labelledby="editModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="editModalLabel">Edit Note</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="etitle" className="form-label">Title</label>
                  <input type="text" className="form-control" id="etitle" name="etitle"
                    value={note.etitle} onChange={onChange} minLength={3} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="edescription" className="form-label">Description</label>
                  <input type="text" className="form-control" id="edescription" name="edescription"
                    value={note.edescription} onChange={onChange} minLength={5} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="etag" className="form-label">Tag</label>
                  <input type="text" className="form-control" id="etag" name="etag"
                    value={note.etag} onChange={onChange} />
                </div>
                <div className="form-check form-switch">
                  <input className="form-check-input" type="checkbox" role="switch"
                    id="eimportant" name="eimportant"
                    checked={note.eimportant} onChange={onChange} />
                  <label className="form-check-label" htmlFor="eimportant">
                    Mark as important
                  </label>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button ref={refClose} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button
                disabled={note.etitle.length < 3 || note.edescription.length < 5}
                type="button" className="btn btn-primary" onClick={handleClick}>
                Update Note
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="row my-3">
        <h2>Your Notes</h2>

        {/* 🆕 3: search box + tag dropdown */}
        <div className="d-flex flex-wrap gap-2 my-2">
          <input
            type="text"
            className="form-control"
            style={{ maxWidth: "350px" }}
            placeholder="🔍 Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="form-select"
            style={{ maxWidth: "200px" }}
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
          >
            {tags.map((tag) => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>

        <div className="container">
          {notes.length === 0 && "No notes to display"}
          {notes.length > 0 && filteredNotes.length === 0 && "No notes match your search"}
        </div>

        {/* changed: sortedNotes.map → filteredNotes.map */}
        {filteredNotes.map((note) => (
          <NoteItem key={note._id} note={note} updateNote={updateNote} />
        ))}
      </div>
    </>
  );
};

export default Notes;