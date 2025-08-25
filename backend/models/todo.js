const mongoose =require('mongoose');

const TodoSchema=new mongoose.Schema({
    name:String,
    isCompleted:Boolean,
});



const TodoModel=mongoose.model("TodoModel",TodoSchema);


module.exports=TodoModel;