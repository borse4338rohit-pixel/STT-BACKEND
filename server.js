const express = require('express');
const mongoose = require('mongoose')
const app = express();

mongoose.connect('mongodb://borse4338rohit_db_user:EIa6UJzDD1NV6MKF@ac-ma6d06b-shard-00-00.algtdhl.mongodb.net:27017,ac-ma6d06b-shard-00-01.algtdhl.mongodb.net:27017,ac-ma6d06b-shard-00-02.algtdhl.mongodb.net:27017/?ssl=true&replicaSet=atlas-8eup0p-shard-0&authSource=admin&appName=stt-backend');

mongoose.connection.on('connected',connected=>{
    console.log('Database connected')
})

mongoose.connection.on('error',(err)=>{
    console.log("Eroor")
})

app.use('/',(req,res)=>{
    res.send("welcome")
})

app.listen(3001, () => {
    console.log('Server is connected');
});