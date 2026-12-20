import mongoose from "mongoose";

//טבלת קוד
const carModelsSchema=mongoose.Schema({
// _id:mongoose.Schema.Types.ObjectId,

company:{
    type:String,
    required:true,
    maxLength:30
},

model:{
    type:String,
    required:true,
    maxLength:30
},

carTypeId:{
    type:mongoose.Types.ObjectId,
    required:true,
    ref:'CarTypes'
}
})

export default mongoose.model('CarModels',carModelsSchema)


// קוד, חברה, מודל, קוד סוג רכב 
