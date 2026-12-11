import React from 'react';

export default function NoteItem({ note }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100">
        <div className="card-body">
          <h5 className="card-title">{note.title}</h5>
          <p className="card-text">{note.description}</p>
          <span className="badge bg-secondary">{note.tag}</span>
        </div>
      </div>
    </div>
  );
}