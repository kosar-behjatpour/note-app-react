function NoteStatus({notes}) {
    const allNote = notes.length;
    const completedNote = notes.filter(item=>item.isCompelet).length;
    const open = allNote - completedNote;

    if(!allNote) return <h2>No Notes has already been aded!</h2>
  return (
    <ul className="note-status">
      <li>
        All <span>{allNote}</span>
      </li>
      <li>
        Completed <span>{completedNote}</span>
      </li>
      <li>
        Open <span>{open}</span>
      </li>
    </ul>
  );
}

export default NoteStatus;
