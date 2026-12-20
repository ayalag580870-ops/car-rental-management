import mongoose from "mongoose";

//טבלת קוד
const userTypesSchema=mongoose.Schema({
// _id:mongoose.Schema.Types.ObjectId,
    descriptions:{
    type:String,
    required:true,
    maxLength:20
}
})

export default mongoose.model('UserTypes',userTypesSchema)

