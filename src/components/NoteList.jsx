function NoteList({ notes, onDelete, onChecked , sortBy}) {
   let sortedNotes = notes;
  if(sortBy ==="latest")
    sortedNotes =[...notes].sort((a , b)=>new Date(b.createdAt) - new Date(a.createdAt));

  if(sortBy ==="earliest")
    sortedNotes =[...notes].sort((a , b)=>new Date(a.createdAt) - new Date(b.createdAt));

  if(sortBy ==="compeleted")
    sortedNotes =[...notes].sort((a , b)=>Number(b.isCompelet) - Number(a.isCompelet));
  return (
    <div className="note-list">
      {sortedNotes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onChecked={onChecked}
        />
      ))}
    </div>
  );
}

export default NoteList;

function NoteItem({ note, onDelete, onChecked }) {
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return (
    <div className={`note-item ${note.isCompelet ? "completed" : ""}`}>
      <div className="note-item__header">
        <div>
          <p className="title">{note.noteTitle}</p>
          <p className="desc">{note.noteDes}</p>
        </div>
        <div className="actions">
          <button onClick={() => onDelete(note.id)}>❌</button>
          <input
            type="checkbox"
            onChange={onChecked}
            checked={note.isCompelet}
            name={note.id}
            id={note.id}
            value={note.id}
          />
        </div>
      </div>
      <div className="note-item__footer">
        {new Date(note.createdAt).toLocaleDateString("en-US", options)}
      </div>
    </div>
  );
}
