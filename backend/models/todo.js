const mongoose =require('mongoose');

const TodoSchema=new mongoose.Schema({

    name:String,
    isCompleted:Boolean,
    userId:String,
});



const TodoModel=mongoose.model("TodoModel",TodoSchema);


module.exports=TodoModel;