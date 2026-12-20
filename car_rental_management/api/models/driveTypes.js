import mongoose from "mongoose";

//טבלת קוד
const driveTypesSchema=mongoose.Schema({
// _id:mongoose.Schema.Types.ObjectId,

description:{
    type:String,
    required:true,
    maxLength:30
},

pricePerLiter:{
    type:Number,
    required:true,
}
})

export default mongoose.model('DriveTypes',driveTypesSchema)

