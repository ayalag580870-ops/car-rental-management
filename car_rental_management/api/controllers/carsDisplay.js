
import Car from '../models/car.js';
import mongoose from 'mongoose';
import DriveTypes from '../models/driveTypes.js'
import CarTypes from '../models/carTypes.js'
import carModels from '../models/carModels.js';

//פונקציה להצגת כל הרכבים
//כולל סינונים לפי דגם, סוג הנעה, סוג רכב, מספר מושבים ועיר
export const getCars = (req, res) => {


    Car.find().populate({ path: 'driveTypeId', select: 'description' })
        .populate({ path: 'modelId', select: 'company model', populate: { path: 'carTypeId', select: 'description' } })

        .then(cars => {
            let { indexCategory, paramForFilter } = req.query;

            switch (indexCategory) {
                case '0':
                    {
                        cars = cars.filter(car => car.modelId.model === paramForFilter && car.isAvailable === true); break;
                    }
                case '1':
                    {
                        cars = cars.filter(car => car.driveTypeId.description === paramForFilter && car.isAvailable === true);
                        break;
                    }
                case '2':
                    {
                        cars = cars.filter(car => car.modelId.carTypeId.description === paramForFilter && car.isAvailable === true);
                        break;
                    }
                case '3':
                    {
                        const numberOfSeats = Number(paramForFilter); // המרת paramForFilter למספר
                        cars = cars.filter(car => car.numberOfSeats === numberOfSeats && car.isAvailable === true);
                        break;
                    }
                case '4':
                    {
                        cars = cars.filter(car => car.city === paramForFilter && car.isAvailable === true);
                        break;
                    }

                default:
                    break;
            }

            res.status(200).send(cars);
        })
        .catch(error => {
            res.status(500).send({ message: 'carsDisplay faild', error: error.message });
        })
};

//פונקצית הוספת רכב
export const addCar = (req, res) => {

    const { licensePlateNumber, modelId, numberOfSeats, image, year, isGears, driveTypeId, pricePerHour, consumptionPerKm, remainingInLiters, street, city } = req.body
    const imageUrl = req.file ? `/${req.file.filename}` : ""; // שמירת כתובת התמונה
    const newCar = new Car(
        {
            licensePlateNumber,
            modelId,
            numberOfSeats,
            image: imageUrl,
            year,
            isGears,
            driveTypeId,
            pricePerHour,
            consumptionPerKm,
            remainingInLiters,
            street,
            city,
            isAvailable: true
        })
    newCar.save()
        .then(car => {
            return res.status(201).json({ message: 'Adding car succeeded', car });
        })
        .catch(error => {
            return res.status(500).send({ message: 'adding car faild', error: error.message })
        })
}

// פונקצית עדכון פרטי רכב וסוג הנעה

export const updateCar = async (req, res) => {
    const { id } = req.params; //  מזהה הרכב או סוג ההנעה
    const { description, pricePerLiter, ...carDetails } = req.body;

    // אם יש קובץ בתגובה, נעדכן את כתובת התמונה
    const imageUrl = req.file ? `/${req.file.filename}` : ""; // שמירת כתובת התמונה

    // אם יש כתובת תמונה, נוסיף אותה לאובייקט העדכון
    if (imageUrl) {
        carDetails.image = imageUrl;
    }

    try {

        // עדכון פרטי הרכב
        const updatedCar = await Car.findByIdAndUpdate(id, carDetails, { new: true });
        if (!updatedCar && carDetails._id) {
            return res.status(404).send({ error: 'הרכב לא נמצא' });
        }

        // אם סופק מזהה של סוג ההנעה, נעדכן את פרטי סוג ההנעה

        if (description && pricePerLiter) {
            // המרת המחרוזת ל-ObjectId
            const updatedDriveTypeId = await DriveTypes.findByIdAndUpdate(
                id,
                { pricePerLiter: pricePerLiter },
                { new: true }
            );
            if (!updatedDriveTypeId) {
                return res.status(404).send({ error: 'סוג ההנעה לא נמצא' });
            }
        }

        res.status(200).send({ message: `update succeed` });
    } catch (error) {
        res.status(500).send({ message: 'עדכון הרכב או סוג ההנעה נכשל', error: error.message });
    }
};



//פונקצית מחיקת רכב
export const deleteCar = (req, res) => {
    const { id } = req.params;
    Car.findByIdAndDelete(id)
        .then(car => {
            res.status(200).send({ message: `delete car ${car._id} succeed! ` })
        })
        .catch(error => {
            res.status(500).send({ message: 'deleteCar faild', error: error.message })
        })
}


//טבלאות קוד

//צפיה בסוגי הנעה
export const getDriveTypes = (req, res) => {

    DriveTypes.find()
        .then(driveTypes => {
            res.status(200).send(driveTypes);
        })
        .catch(error => {
            res.status(500).send({ message: 'driveTypesDisplay faild', error: error.message });
        })
};



//צפיה במודלי רכב
export const getModelTypes = (req, res) => {

    carModels.find()
        .then(carModels => {
            res.status(200).send(carModels);
        })
        .catch(error => {
            res.status(500).send({ message: 'modelTypesDisplay faild', error: error.message });
        })
};



//צפיה בסוגי רכב

export const getCarTypes = (req, res) => {

    CarTypes.find()
        .then(carTypes => {
            res.status(200).send(carTypes);
        })
        .catch(error => {
            res.status(500).send({ message: 'carTypesDisplay faild', error: error.message });
        })
};





