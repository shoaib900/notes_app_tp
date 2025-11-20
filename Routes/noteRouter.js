const express = require("express");
const router = express.Router();
const {addNote,getAllNotes,deleteNote,updateNote} = require("../Controller/NoteController");
const auth = require("../Middlewares/auth");

router.post("/addnote",auth, addNote);
router.get("/getallnotes", getAllNotes);
router.put("/updatenote/:id",updateNote);
router.delete("/deletenote/:id",deleteNote);

module.exports = router;

