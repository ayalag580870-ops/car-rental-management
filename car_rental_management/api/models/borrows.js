import mongoose from "mongoose";

//טבלת קוד
const borrowsSchema=mongoose.Schema({
// _id:mongoose.Schema.Types.ObjectId,

userId:{
    type:mongoose.Types.ObjectId,
    required:true,
    ref:'User'
},

carId:{
    type:mongoose.Types.ObjectId,
    required:true,
    ref:'Car'
},

borrowDate:{
    type:String,
    required:true,
},

borrowHour:{
    type:String,
    required:true,
    maxLength:10
},
})

export default mongoose.model('Borrows',borrowsSchema)


