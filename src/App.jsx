import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import AddNote from "./components/AddNote";
import NoteList from "./components/NoteList";
import NoteStatus from "./components/NoteStatus";
function App() {
  const [notes, setNotes] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const handleNote = (newNotes) => {
    setNotes((prevNotes) => [...prevNotes, newNotes]);
  };
  const handleDeleteNote = (id) => {
    // const filteredNotes = notes.filter((item) => item.id !== id);
    setNotes((prevNotes) => prevNotes.filter((item) => item.id !== id));
  };
  const handleCheckBox = (e) => {
    const noteId = Number(e.target.value);

    // const newNote = notes.map((item) =>
    //   item.id === noteId ? { ...item, isCompelet: !item.isCompelet } : notes
    // );
    setNotes((prevNotes) =>
      prevNotes.map((item) =>
        item.id === noteId ? { ...item, isCompelet: !item.isCompelet } : item
      )
    );
  };
 
  return (
    <div className="container">
      <Header note={notes} sortBy={sortBy} onSort={(e) => setSortBy(e.target.value)}/>
      <div className="note-app">
        <AddNote onAddNote={handleNote} />
        <div className="note-container">
          <NoteStatus notes={notes}/>
          <NoteList
            notes={notes}
            sortBy={sortBy}
            onDelete={handleDeleteNote}
            onChecked={handleCheckBox}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
