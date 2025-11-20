require("dotenv").config();
const express = require("express");
const app = express();
const DB = require("./db")
const cors = require("cors")
const authRouter = require("./Routes/authRouter")
const noteRouter = require("./Routes/noteRouter")
const PORT = process.env.PORT || 8000;

// middlewares --
app.use(express.json())
app.use(cors())
app.use("/", authRouter);
app.use("/", noteRouter)


// DB connection --
DB();

app.get("/",(req,res)=>{
    res.send("hello world")
})

app.listen(PORT, ()=> console.log(`server is running on port ${PORT}`))