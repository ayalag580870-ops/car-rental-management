
//צפייה בהשאלות שותפהה לשתיהם
import mongoose from 'mongoose';
import Borrows from "../models/borrows.js";
import User from "../models/user.js";
import Return from "../models/return.js"

export const getBorrows = async (req, res) => {
    try {
        const { userId } = req.query; // קבלת userId מה-query (אופציונלי)

        let borrows;

        if (userId) {

            // המרת userId למזהה ObjectId של MongoDB
            const objectId = new mongoose.Types.ObjectId(userId);

            //  שליפת כל ההשאלות של המשתמש
            const userBorrows = await User.findById(objectId).select('borrows')

            //תעבור על כל טבלת השאלות איפה שקוד השאלה שווה לקוד השאלה שבמערך של המשתמש ששלחו לך תציג את זה
            borrows = await Borrows.find({ '_id': { $in: userBorrows.borrows } })
                .populate({
                    path: 'carId',
                    select: 'isAvailable licensePlateNumber pricePerHour remainingInLiters',
                    populate: {
                        path: 'driveTypeId',
                        select: 'pricePerLiter'
                    }
                })
                .populate({
                    path: 'userId',
                    select: 'userName'
                });

        }
        else {
            //  שליפת כל ההשאלות
            borrows = await Borrows.find()
                .populate({
                    path: 'carId',
                    select: 'isAvailable licensePlateNumber pricePerHour remainingInLiters',
                    populate: {
                        path: 'driveTypeId',
                        select: 'pricePerLiter'
                    }
                })
                .populate({
                    path: 'userId',
                    select: 'userName'
                });

        }


        // הוספת תאריך ההחזרה לכל השאלה
        const borrowsWithReturnDates = await Promise.all(
            borrows.map(async borrow => {
                const returnRecord = await Return.findOne({ borrowId: borrow._id });
                const borrowObject = borrow.toObject(); // המרת המסמך לאובייקט רגיל
                borrowObject.returnDate = returnRecord ? returnRecord.returnDate : null;
                borrowObject.returnHour = returnRecord ? returnRecord.returnHour : null;
                return borrowObject;
            })
        );

        res.status(200).json({ borrows: borrowsWithReturnDates, message: "borrowsDisplay succeeded" });

    }
    catch (error) { res.status(500).json({ message: "borrowsDisplay faild", error: error.message }); }
};

