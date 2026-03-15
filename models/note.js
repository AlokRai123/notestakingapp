
import mongoose from 'mongoose'
import { type } from 'os'

const NoteSchema = new mongoose.Schema({

    title : {
        type : String,
        required : true,
        maxLenght : 100,
    },
    content : {
        type : String,
        required : true,
        maxLenght : 1000,
    },
    createdAt : {
        type : Date,
        default : Date.now,
    },
    updatedAt : {
        type : Date,
        default : Date.now
    },
})

NoteSchema.pre('save', function(next){
    this.updatedAt = Date.now()
    next();
})

export default mongoose.models.Note || mongoose.model("Note", NoteSchema);