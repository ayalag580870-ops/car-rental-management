

import express from "express";

import { getModelAndCarTypes } from "../controllers/carModelsDisplay.js";
import { addModel } from "../controllers/carModelsDisplay.js";


const router = express.Router();

router.get('/modelAndCarTypes',getModelAndCarTypes)

router.post('/addModel',addModel)



export default router;


