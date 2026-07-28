const mongoose = require('mongoose');

mongoose.connect("");

mongoose.connection.on('connected',connected=>{
  console.log("Database is connected");
})

mongoose.connection.on('error',err=>{
  console.log("Error connecting to database")  
})