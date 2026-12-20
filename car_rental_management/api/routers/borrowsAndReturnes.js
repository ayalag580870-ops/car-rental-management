
import express from "express";

import {checkAuth} from "../middelwares.js";
import {makeBorrow} from "../controllers/borrowsAndReturnes.js"; 
import {makeReturn} from "../controllers/borrowsAndReturnes.js"

const router = express.Router();

router.post('/b',checkAuth,makeBorrow)
router.post('/r',checkAuth,makeReturn)

export default router;