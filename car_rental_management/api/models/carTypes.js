import mongoose from "mongoose";

//טבלת קוד
const carTypesSchema=mongoose.Schema({
// _id:mongoose.Schema.Types.ObjectId,

description:{
    type:String,
    required:true,
    maxLength:30
}
})

export default mongoose.model('CarTypes',carTypesSchema)

