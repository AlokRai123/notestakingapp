import Image from "next/image";
import dbConnect from "@/lib/db";
import NotesClient from "@/components/NotesClient";
import Note from "@/models/note";

async function getNotes() {
   await dbConnect();
   const notes = await Note.find({}).sort({createdAt:-1}).lean()

   return notes.map((note) => (
    {
      ...note,
    _id :note._id.toString()
    }
   ));
}

export default async function Home() {

  const notes = await getNotes();
  console.log(notes);
 
  return (
    <div className="min-h-screen  flex flex-col p-4">
      <h1 className="text-4xl font-bold mb-4">Welcome to the Staking App</h1>
      <NotesClient initialNotes={notes} />
    </div>
  );
}
