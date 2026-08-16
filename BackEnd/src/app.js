import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketmanager.js";
import userRoutes from "./routes/usersroutes.js";
import dns from "dns";

dns.setServers(["8.8.8.8"]);


const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port",(process.env.PORT || 8000));

app.use(cors());
app.use(express.json({limit : "40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",userRoutes);

app.get("/home",(req,res)=>{
    res.json({"Hello" : "World"});
});

const Start = async()=>{

    const connectionDb = await mongoose.connect("mongodb+srv://sagarrupanwar20_db_user:XBm5FDZXqYRwuAjA@cluster0.gkfjw1r.mongodb.net/");

    console.log(`MONGO Connected DB Host : ${connectionDb.connection.host}`)

    server.listen(app.get("port"),()=>{
        console.log("Listening On port 8000");
    });


}
Start();