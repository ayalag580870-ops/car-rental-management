
import express from "express";
import {checkAuth} from "../middelwares.js";


import {getBorrows} from "../controllers/borrowsDisplay.js"; 

const router = express.Router();

router.get('/borrows',checkAuth,getBorrows)

export default router;