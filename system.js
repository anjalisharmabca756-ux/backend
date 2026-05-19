const app = require("./src/app")
const connectDB = require("./src/db/db")

connectDB();
app();
app.get('/api/user',(req,res)=>{

    res.send("rishi")
})

    
