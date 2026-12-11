import React from 'react';
import { Navigate } from 'react-router-dom';
import AddNote from './AddNote';
import Notes from './Notes';

export default function Home() {
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="my-3">
      <AddNote />
      <Notes />
    </div>
  );
}