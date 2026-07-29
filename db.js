const express = require('express');
const connectDB = require("./config/db");
const userRoutes = require('./routes/User')

const app = express();
// connectDB();

//Middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.use('/users',userRoutes);

app.listen(3002,()=>{
    console.log("Server is up")
})