const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"auth1"
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
})

const Notes = mongoose.model("notes",NoteSchema);

module.exports = Notes;