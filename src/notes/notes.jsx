import { useState } from "react";

import './note.css'
function Note() {

  const [notes, setnotes] = useState(JSON.parse(localStorage.getItem("notes")) || [])
  const [text, settext] = useState("")
  const [color, setcolor] = useState("lightyellow")


  const add = () => {
    if (text === "") {
      alert("please enter something ")
      return
    }

    const note = {
      id: Date.now(),
      text: text,
      color: color
    }

    const update = [...notes, note]
    setnotes(update)
    localStorage.setItem("notes", JSON.stringify(update))
    settext("")
  }

  const deleteN = (id) => {
    const update = notes.filter(n => n.id !== id)
    setnotes(update)
    localStorage.setItem("notes", JSON.stringify(update))

  }
  return (<>

 <div className="notes-app">
  <div className="notes-container">
    <h2>Simple Notes</h2>
    <div className="input-area">
      <input
        type="text"
        placeholder="Write notes..."
        value={text}
        onChange={(e) => settext(e.target.value) }
      />
      <input type="color" value={color} onChange={(e) => setcolor(e.target.value)} />
      <button onClick={add}>Add Note</button>
    </div>

    <div className="notes-list">
      {notes.map(note => (
        <div
          key={note.id}
          className="note-item"
          style={{ background: note.color }}
        >
          {note.text}
          <button onClick={() => deleteN(note.id)}>❌</button>
        </div>
      ))}
    </div>
  </div>
</div>


  </>)
}

export default Note