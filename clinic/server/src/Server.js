const express = require("express");
const mongoose = require('mongoose');
mongoose.set('strictQuery', false);
require("dotenv").config();
const MongoURI = process.env.MONGO_URI;

const app = express();
const PORT = process.env.PORT || "8000";

mongoose.connect(MongoURI)
.then(()=>{
  console.log("MongoDB is now connected!")
// Starting server
 app.listen(PORT, () => {
    console.log(`Listening to requests on http://localhost:${PORT}`);
  })
})
.catch(err => console.log(err));

let clinicDB = mongoose.connection.useDb("Clinic").db;

app.get("/home", async(req, res) => {
    res.status(200).send("Everything is Here");
});

app.post("/message", async(req, res) => {
  console.log("NodeJS Server is connected to ReactJS");
  res.redirect("/home");
});