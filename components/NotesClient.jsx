'use client'
import React, {useState} from 'react'
import toast from 'react-hot-toast';

function NotesClient({initialNotes}) {
  const [notes, setNotes] = useState(initialNotes)
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const createNote = async (e) => {
    e.preventDefault();

    if(!title.trim() || !content.trim())  return ;

    setLoading(true);
    try {
        
       const response = await fetch("/api/notes", {
        method : "POST",
        header : {"Content-type" : "appiliaction/json"},
        body : JSON.stringify({title, content}
        
        )
       }) 

       const result = await response.json();
       if(result.success){
        setNotes([result.data, ...notes])
        toast.success("Note created successfully");
        setTitle("");
        setContent("");
       }
       setLoading(false);
    } catch (error) {
       console.error("Error creating note:", error);
       setLoading(false);
       toast.error("Failed to create note. Please try again.");
    }
     };



  return (
    <div className='min-h-screen  flex flex-col p-4 space-y-6'>
        <form onSubmit={createNote} className='bg-white p-6 rounded-lg shadow-md'>
 
           <h2 className='text-xl text-grey-800 font-semibold mb-4 text-center'>Create New Notes</h2>
           <div className='space-y-6'>
            <input
             className='w-full p-3 border border-grey-300 rounded-md focus: outline-none focus:ring-2 focus:ring-blue-500'
             placeholder='Note Title'
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />

            <textarea 
             placeholder='Notes content'
             value={content}
             onChange={(e) => setContent(e.target.value)}
                className='w-full p-3 border border-grey-300 rounded-md focus: outline-none focus:ring-2 focus:ring-blue-500'
            />

            <button
             type='submit'
                disabled={loading}
             className='bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50'
            >
                {loading ? 'Creating...' : "creating Notes"}
            </button>
           </div>
        </form>

        <div className='space-y-4'>
            <p>Your Notes ({notes.length})</p>
          {notes.length === 0 ? (<p className='text-grey-500'>No notes created yet. Create Your first Notes Above</p>) : (
            notes.map((note) => (
                <div key={note._id} className='bg-white p-4 rounded-lg shadow-md'>
                    
                    <div className='flex justify-between items-start mb-2'>
                        <h3 className='text-lg font-semibold text-gray-800'>{note.title}</h3>
                        <span className='text-sm text-gray-500'>{new Date(note.createdAt).toLocaleString()}</span>
                    </div>
                    <div className='text-gray-700'>{note.content}</div>
                    <div className='flex justify-end mt-2'>
                        <button className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'>Edit</button>
                        <button className='bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 ml-2'>Delete</button>
                    </div>
                </div>
            ))
          )}
        </div>
    </div>
  )
}

export default NotesClient