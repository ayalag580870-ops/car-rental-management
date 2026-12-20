import mongoose from "mongoose";

//טבלת קוד
const carReturnSchema = mongoose.Schema({
    // _id: mongoose.Schema.Types.ObjectId,

    borrowId: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: 'Borrows'
    },
    
    returnDate: {
        type: String,
        required: true,
    },

    returnHour: {
        type: String,
        required: true,
        maxLength: 10
    },

    remaining: {
        type: Number,
        required: true,
    },

    amountDue: {
        type: Number,
        required: true,
    },

    isPaidInSecure: {
        type: Boolean,
        required: true,
    },

    cardHolderId: {
        type: String,
        required: false,
        maxLength: 9
    },

    creditCardNumber: {
        type: String,
        required: false,
        maxLength: 16
    },

    valid: {
        type: String,
        required: false,
        maxLength: 7
    },

    cvv: {
        type: String,
        required: false,
        maxLength: 3
    },

})

export default mongoose.model('Return', carReturnSchema)

