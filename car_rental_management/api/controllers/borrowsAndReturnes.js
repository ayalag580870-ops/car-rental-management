

import Borrows from "../models/borrows.js";
import Car from "../models/car.js"
import User from "../models/user.js"
import Return from "../models/return.js"


//רק עבור משתמש

//ביצוע השאלה

export const makeBorrow = async (req, res) => {

    try {
        const { carId, userId, borrowDate, borrowHour } = req.body

        const newBorrow = new Borrows(
            {
                carId,
                userId,
                borrowDate,
                borrowHour
            });

        const borrow = await newBorrow.save();

        await updateCarAvailability(carId, false); // עדכון זמינות הרכב
        await updateUserBorrowStatus(userId, borrow._id); // עדכון מערך השאלות

        return res.status(201).json({ message: 'Adding borrow succeeded and updates completed', borrow });
    }
    catch (error) {
        return res.status(500).send({ message: 'Error during borrow addition or updates', error: error.message });
    }
}

// פונקציה לעדכון זמינות הרכב בעת השאלה
const updateCarAvailability = (carId, availabilityStatus) => {
    return Car.findByIdAndUpdate(carId, { isAvailable: availabilityStatus }, { new: true });
};

// פונקציה לעדכון מערך ההשאלות של המשתמש בעת השאלה
const updateUserBorrowStatus = (userId, borrowId) => {
    return User.findByIdAndUpdate(userId, { $push: { borrows: borrowId } });
};


//ביצוע החזרה

export const makeReturn = async (req, res) => {

    try {
        
        let { userId, carId, borrowId, returnDate, returnHour, remaining, currentCity, currentStreet, amountDue, isPaidInSecure, cardHolderId, creditCardNumber, valid, cvv } = req.body


        //אם נבחר תשלום בשמור תכניס את פרטי האשראי הקיימים עבור אותו משתמש
        if (isPaidInSecure === true) {

            const creditCardDetails = await User.findById(userId).select('cardHolderId creditCardNumber valid cvv')

            cardHolderId = creditCardDetails.cardHolderId,
            creditCardNumber = creditCardDetails.creditCardNumber,
            valid = creditCardDetails.valid,
            cvv = creditCardDetails.cvv
        }

        const newReturn = await new Return(
            {
                borrowId,
                returnDate,
                returnHour,
                remaining,
                amountDue,
                isPaidInSecure,
                cardHolderId,
                creditCardNumber,
                valid,
                cvv
            }
        )

        const _return = await newReturn.save();
        await updateCarDetails(carId, true, remaining, currentCity, currentStreet);


        return res.status(201).json({ message: 'Adding return succeeded and updates completed', _return });
    }
    catch (error) {
        return res.status(500).send({ message: 'Error during return addition or updates', error: error.message });
    }
}


// פונקציה לעדכון זמינות הרכב ויתירה בליטרים של הרכב ועיר ורחוב נוכחיים בעת החזרה
const updateCarDetails = (carId, availabilityStatus, remaining, currentCity, currentStreet) => {
    return Car.findByIdAndUpdate(carId, { isAvailable: availabilityStatus, remainingInLiters: remaining, city: currentCity, street: currentStreet }, { new: true });
};






