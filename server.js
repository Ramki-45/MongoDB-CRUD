import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config();

const app =express();

const PORT= process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

//define the model 

const quoteSchema=new mongoose.Schema({
    text:{
        type:String,
        required:true,
        trim:true,
        minlength:1
    }
}, {timestamps:true})

const Quote=mongoose.model("Quote",quoteSchema);

//get quote
app.get("/api/quotes",async(req,res)=>{
    try{
        const quotes=await Quote.find()
        res.json(quotes)
    }
    catch(err){
        res.status(500).json({error:"Failed to fetch"})
    }
})

//post quotes
app.post("/api/quotes",async(req,res)=>{
    try{
        const { text}=req.body;

        if (!text || !text.trim()){  
            return res.status(400).json({error:"Text is required"})
        }
        const created =await Quote.create({text:text.trim()})
        res.status(201).json(created)
    }
    catch(err){
        res.status(500).json({error:"Failed to Created"})
    }
}) 

// update API
app.put("/api/quotes/:id",async(req,res)=>{
    try{
        const {id}=req.params;
        const { text }=req.body;

        if (!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({error:"Invalid quote ID"});
        }

        if (!text || !text.trim()){  
            return res.status(400).json({error:"Text is required"})
        }
        const updated =await Quote.findByIdAndUpdate(id,
            {text:text.trim()},
             {new: true})


        if (!updated){
            return res.status(404).json({error:"Quote not found"})
        }

        res.json(updated)
    }
    catch(err){
        res.status(500).json({error:"Failed to create quote"})
    }
}) 

//delte quote
app.delete("/api/quotes/:id",async(req,res)=>{
    try{
        const {id}=req.params;
        const { text }=req.body;

        if (!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({error:"Invalid quote ID"});
        }

        const deleted =await Quote.findByIdAndDelete(id)


        if (!deleted){
            return res.status(404).json({error:"Quote not found"})
        }

        res.status(204).end();
    }
    catch(err){
        res.status(500).json({error:"Failed to create quote"})
    }
})

//test API 
app.get("/",(req,res)=>{
    res.send("Hello guys")
})

//connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch((err)=>{
    console.error(`MongoDB connection error : ${err.message}`)
    process.exit(1);
})

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})


