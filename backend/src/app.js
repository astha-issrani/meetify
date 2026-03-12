import express from "express";
import cors from "cors";
import crypto from "crypto";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import {Server} from "socket.io";
import { connectToSocket } from "./controllers/socketManager.js";
import {createServer} from "node:http";
import userRoutes from "./routes/users.routes.js";

const app=express();
const server=createServer(app);
const io=connectToSocket(server);

app.set("port", (process.env.PORT ||5000));
//to take port from app
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

app.get("/home", (req,res)=>{
    res.send("Welcome to Meetify Backend");
});

const start= async()=>{
    app.set("mongo_user");
    console.log("MONGO_URI =>", process.env.MONGO_URI);

    const connectionDB=await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    server.listen(app.get("port"),()=>{//to take port from app
        console.log("server is listening on port 5000");
    })
}
start();