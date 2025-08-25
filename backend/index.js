const express=require("express");
const app=express();
const bodyParser=require("body-parser");//to read json data from client and sent js obj to server
const cors=require("cors");
const TodoModel=require("./models/todo");

require("dotenv").config();
require("./models/db");
const auth=require("./routes/auth");
const productRouter=require("./routes/productRouter");


const PORT=process.env.PORT|| 8080;

app.get('/ping',(req,res)=>{
    res.send('PONG');//so server is ready
})
//middleware--to read req response

app.use(bodyParser.json());
app.use(cors());//app.use(cors([3000]));allows only 3000 PORT requests--cors is used to allow different ports coming to backend
app.use('/auth',auth);
app.use('/home',productRouter);

app.get("/todo",(req,res)=>{
    res.status(200).json({
        name: "Gaurab"
    })
})

app.post('/todo',async(req,res)=>{
   try{
    console.log("-----POST/TODO-------headers--------",req.headers);
    console.log("-----POST/TODO-------body--------",req.body);
    const tasks=req.body;
    const payload = {
        name: tasks?.name,
        isCompleted: tasks?.isCompleted ?? false,
    }
    await TodoModel.create({...payload})
    res.status(202).json({//Successful response
        message: "Successfully added todo"
    })

    }catch(err){
         res.status(400).json({message:"Internal Error"})
    }
 
   
})



app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
})


