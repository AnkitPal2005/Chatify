import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './Routes/auth.Route.js';
import messageRoutes from './Routes/message.Route.js';
dotenv.config();

const app=express();
app.use("/api/auth",authRoutes);
app.use("/api/message",messageRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})