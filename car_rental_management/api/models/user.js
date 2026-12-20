import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    // _id: mongoose.Schema.Types.ObjectId,
    
    userName: {
        type: String,
        required: true,
        maxLength: 20
    },

    identity: {
        type: String,
        required: true,
        maxLength: 9
    },

    phone: {
        type: String,
        required: true,
        maxLength: 10
    },

    password: {
        type: String,
        required: true,
        minLength: 6
    },

    creditCardNumber: {
        type: String,
        required: true,
        minLength: 16
    },

    valid: {
        type: String,
        required: true,
        minLength: 5
    },

    cvv: {
        type: String,
        required: true,
        minLength: 3
    },

    userTypeId:
    {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: 'UserTypes'
    },

    borrows: [{
        type: mongoose.Types.ObjectId,
        ref: 'Borrows'  // הפניה להשאלות
    }]

})

export default mongoose.model('User', userSchema)

