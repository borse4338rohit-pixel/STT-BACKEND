const express = require('express');

const router = express.Router();


router.post('/register',(req,res)=>{
    try{
        const userData = req.body;
        console.log(userData)
        res.status(201).json({
            "message":"Registraton Successful"
        })
    }catch(err){
       res.json({
            "message":"Unable to register user"
        })
    }
});


router.get('/get-user-data',(req,res)=>{
    try{

        res.status(200).json({
            "name":"Rohit",
            "age":22,
            email:"srahul9134@gmail.com"
        })

    }catch(err){
        console.log(err);
        res.json({
            "message":"Unable to get users data"
        })
    }
})


module.exports = router;