const mongoose=require("mongoose")
const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        enum:["Pizza","Drinks","Creamed","Salads"],
        required:true
    },
    price:{
        type:Number,
        required:true,
        min:0
    },
    picture:{
        type:String
    }
},{
    timestamps:true
})
module.exports=mongoose.model("Product",productSchema)

