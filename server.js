require("dotenv").config()
const express =require("express")
const app=express()
const cors=require("cors")
app.use(cors({origin:"*"}))

const port=process.env.PORT || 8080


app.get("/demo",async (req,res) => {
    res.status(200).json({message:"app is launched successfully"})
})
app.listen(port,()=>{
    console.log("server started")
})