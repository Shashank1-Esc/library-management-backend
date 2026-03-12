const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")

const connectDB = require("./config/db")
const bookRoutes = require("./routes/bookRoutes")

dotenv.config()

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api", bookRoutes)

app.get("/", (req,res)=>{
res.send("Library API Running")
})

app.listen(process.env.PORT, ()=>{

console.log(`Server running on port ${process.env.PORT}`)

})