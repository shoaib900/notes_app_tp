const Notes = require("../Models/noteModel");


const addNote = async (req, res) => {

    // res.json(req.user)
    const { title, description } = req.body;
  const notes = await Notes.create({
        user: req.user._id,
        title,
        description
    })
    return res.status(201).json({ "message": "note created successfully...",notes })

}
const getAllNotes = async (req, res) => {
    const note = await Notes.find({})
    return res.status(200).send(note).json({ "message": "data got successfully..." })
}

const deleteNote = async (req, res) => {
    const noteId = req.params.id;
    await Notes.findByIdAndDelete(noteId, req.body);
    return res.status(201).json({ "message": "you have deleted a note successfully..." })

};

const updateNote = async (req, res) => {
    const noteId = req.params.id;
    await Notes.findByIdAndUpdate(noteId, req.body);
    return res.status(201).json({ "message": "you have updated note successfully..." })
};


module.exports = { addNote, getAllNotes, deleteNote, updateNote }