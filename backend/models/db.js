//imp
const mongoose=require("mongoose");

//mongodb connection by creating  a database

const mongo_url=process.env.MONGO_URL;
mongoose.connect(mongo_url)
.then((res)=>{
    console.log("Database Connected Successfully");
})
.catch(err=>{
    console.log("MongoDB Connection Failed!",err);
});



