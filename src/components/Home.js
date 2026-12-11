import React from 'react';
import { Navigate } from 'react-router-dom';
import AddNote from './AddNote';
import Notes from './Notes';

export default function Home() {
  // Not logged in → send to the login page
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container my-3">
      <AddNote />
      <h2>Your Notes</h2>
      <Notes />
    </div>
  );
}