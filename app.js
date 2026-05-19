// server to create karna
const express = require('express');
const userModel = require("./models/note.model")
const newUserModel = require("./models/newUser.model.js")
const cors = require("cors")

const app = express();
app.use(express.json());
app.use(cors())


app.post("/api/login",(req,res)=>{
    const {email , password} = req.body;
    userModel.findOne({email:email})
    .then(user=>{
        if(user){
        if(user.password === password){
            res.json("Success")
        }else{
            res.json("the password is incorrect")
        }
    }else{
        res.json("No record found")
    }
    })
})


app.post("/api/users",async(req,res)=>{

    const data = req.body
    await userModel.create({
        
        username: data.name,
        email: data.email,
        password: data.password
    })
    res.status(201).json({
        message : "User created"
    })
})
app.post("/api/newUsers",async(req,res)=>{


    const userData = req.body
    await newUserModel.create({

        username: userData.username,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      age: userData.age,
      address: userData.address,
    })
    res.status(201).json({
        message : "User created"
    })
})
app.get("/", function(req, res) {
  res.send("Backend running");
});

app.get("/api/newUsers",async(req,res)=>{
    
     try {
    const users = await newUserModel.find(); 
    res.send(users)
    console.log(users);
  } catch (err) {
    console.error(err);
  }
  
    
})




module.exports = app;