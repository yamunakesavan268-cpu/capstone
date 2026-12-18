import express from "express"; import mongoose from "mongoose"; import cors from "cors"; import dotenv from "dotenv";
import authRoutes from "./src/routes/auth.js"; import sessionRoutes from "./src/routes/sessions.js";
dotenv.config(); const app=express(); app.use(cors({origin:process.env.CLIENT_URL||"http://localhost:5173"})); app.use(express.json());
app.get("/api/health",(_,res)=>res.json({message:"API running"})); app.use("/api/auth",authRoutes); app.use("/api/sessions",sessionRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:err.message||"Server error"});});
mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log("API running"))).catch(e=>{console.error(e);process.exit(1);});
