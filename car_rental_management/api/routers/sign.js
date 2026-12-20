import express from "express";

import {
    signIn,
    signUp
} from "../controllers/sign.js";


const router = express.Router();

router.get('/identity/:identity/phone/:phone/password/:password', signIn);

router.post('/', signUp)

export default router
