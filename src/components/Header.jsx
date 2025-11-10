
function Header({ note , sortBy , onSort}) {
  
  return (
    <div className="note-header">
      <h1>My Notes ({note.length})</h1>
      <select value={sortBy} onChange={onSort}>
        <option value="latest">select by latest</option>
        <option value="earliest">select by earliest</option>
        <option value="compeleted">compeleted</option>
      </select>
    </div>
  );
}

export default Header;
