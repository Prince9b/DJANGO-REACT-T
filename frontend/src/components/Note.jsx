import React from 'react'

function Note({note, onDelete}) {
  return (
    <div>
        <p>{note.title}</p>
        <p>{note.content}</p>
        <p>{}</p>
        <button onClick={()=>onDelete(note.id)}>delete</button>
    </div>
  )
}

export default Note