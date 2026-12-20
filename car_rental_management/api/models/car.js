import mongoose from "mongoose";

//טבלת קוד
const carCarSchema=mongoose.Schema({
// _id:mongoose.Schema.Types.ObjectId,

licensePlateNumber:{
    type:String,
    required:true,
    maxLength:12
},

modelId:{
    type:mongoose.Types.ObjectId,
    required:true,
    ref:'CarModels'
},

numberOfSeats:{
    type:Number,
    required:true,
    maxLength:15
},
image:{
    // type:Image,
    type:String,
    required:true,
},
year:{
    type:String,
    required:true,
    maxLength:4
},

isGears:{
    type:Boolean,
    required:true,
},

driveTypeId:{
    type:mongoose.Types.ObjectId,
    required:true,
    ref:'DriveTypes'
},

pricePerHour:{
    type:Number,
    required:true,
},

consumptionPerKm:{
    type:Number,
    required:true,
},

remainingInLiters:{
    type:Number,
    required:true,
},

street:{
    type:String,
    required:true,
    maxLength:30
},

city:{
    type:String,
    required:true,
    maxLength:30
},

isAvailable:{
    type:Boolean,
    required:true,
},


})

export default mongoose.model('Car',carCarSchema)

