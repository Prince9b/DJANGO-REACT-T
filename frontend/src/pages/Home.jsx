import React, { useEffect, useState } from 'react'
import api from '../api'
import Note from '../components/Note'


function Home() {
  const [title, setTitle] = useState('')
  const [content, setContent]= useState('')
  const [notes, setNotes] = useState([])

  useEffect(()=>{
    getNotes()
  },[])

  const getNotes= ()=> {
    const res= api.get("/api/notes/")
    .then((res)=>res.data)
    .then((data)=> {setNotes(data) ;console.log(data)})
    .catch((err)=> alert(err))
  }

  const deleteNote= (id) =>{
    api.delete(`/api/notes/delete/${id}/`)
    .then((res)=>{
      if(res.status === 204) alert('note supprime')
      else alert('not deleted')
      getNotes()
    })
    .catch((err)=>alert(err))
    
  }
  const createNote= (e)=>{
    e.preventDefault()
    api.post('/api/notes/', {title, content})
    .then((res)=>{
      if(res.status===201) alert('note cree')
      else alert('not created')
      getNotes()
    })
    .catch((err)=>alert(err))
    
  }
  return (
    <div>
      <div>
        <h2>Notes</h2>
        {notes.map((note)=> <Note note={note} onDelete={deleteNote} key={note.id} />)}

        <form onSubmit={createNote}>
          <label htmlFor="">Title</label>
          <input type="text" value={title} onChange={(e)=> setTitle(e.target.value)} />
          <br />
          <label htmlFor="">content</label>
          <input type="text" value={content} onChange={(e)=> setContent(e.target.value)} />

          <button type='submit'>Enregistrer</button>
        </form>
      </div>
    </div>
  )
}

export default Home