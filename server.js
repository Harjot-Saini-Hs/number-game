//(Importing packages)
const express = require("express"); //used to create server
const mongoose = require("mongoose"); //used to connect mongodb database
const cors = require("cors"); //allow frontend to talk with backend

//create express app
const app = express(); //create server app , app is main server

//midddleware
app.use(cors()); //allow frontend requests (like html,js)
app.use(express.json()); //allow server to read JSON data from frontend 

//connect mongoDB
mongoose.connect("mongodb://127.0.0.1:27017/guessgame") //connect to mongodb , database name = guessgame
.then(()=>console.log("MongoDB Connected")); //if connected prints - mongodb connected

//create schema (database structure)
const playerSchema = new mongoose.Schema({ // this defines how data will stored 
name:String,              // database fields -> name    attempts
attempts:Number                           //   harjot    3
});

//create model
const Player = mongoose.model("Player",playerSchema); // creates player table , use player to save data

//create post api
app.post("/save-score",async(req,res)=>{ //creates api : post/ save score , frontend will call this API to save score

const {name,attempts}=req.body; //get data from frontend

const player=new Player({ //creates player objects , creates new player data: harjot - 3 attempts
name:name,
attempts:attempts
});

await player.save(); // saves data in mongodb database

res.send("Score Saved"); //after saving data , server sends message - score saved

});

app.listen(5000,()=>{ // starts server on port 5000
console.log("Server running on port 5000"); // when server runs print - server running on port 5000
});