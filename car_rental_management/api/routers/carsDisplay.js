

import express from "express";

import { getCars} from "../controllers/carsDisplay.js"; 
import { deleteCar } from "../controllers/carsDisplay.js";
import { addCar } from "../controllers/carsDisplay.js";
import { updateCar } from "../controllers/carsDisplay.js";
import { deleteMiddelwares, upload } from "../middelwares.js";
import { getDriveTypes} from "../controllers/carsDisplay.js"
import { getModelTypes} from "../controllers/carsDisplay.js"
import { getCarTypes} from "../controllers/carsDisplay.js"



const router = express.Router();

router.get('/allCars', getCars); 

router.delete('/deleteCar/:id' ,deleteMiddelwares, deleteCar); 

router.post('/addCar',upload.single('image'),addCar)

router.patch('/updateCar/:id',upload.single('image'), updateCar); 


router.get('/driveTypes',getDriveTypes)

router.get('/modelTypes',getModelTypes)

router.get('/carTypes',getCarTypes)


export default router;
