import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import UserTypes from './api/models/userTypes.js'

import signRouter from './api/routers/sign.js';

import carsRouter from './api/routers/carsDisplay.js'; 
import carModelsRouter from './api/routers/carModelsDisplay.js'; 

import borrowAndReturnesRouter from './api/routers/borrowsAndReturnes.js';
import borrowsDisplayRouter from './api/routers/borrowsDisplay.js';

////

import path from 'path';
import { fileURLToPath } from 'url';

////

// הגדרת __dirname ב-ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);





const app = express();
const PORT = 3001;
dotenv.config();
app.use(cors());
app.use(bodyParser.json());

////

// הגשת קבצים סטטיים מתיקיית uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/sign', signRouter);

app.use('/carsDisplay', carsRouter);
 app.use('/carModelsDisplay', carModelsRouter);

app.use('/borrowsOrReturnes',borrowAndReturnesRouter);
app.use('/borrowsDisplay',borrowsDisplayRouter);







// חיבור ל-MongoDB
mongoose.connect(process.env.URI)
  .then(() => {
    console.log('Success to connect MongoDB');
  })
  .catch(err => {
    console.log({ error: err.message });
  });

// הגדרת בקשת GET לשליפת סוגי המשתמשים
app.get('/user-types', async (req, res) => {
  try {
    const userTypes = await UserTypes.find(); // שליפה של כל הנתונים
    res.status(200).json(userTypes); // מחזירים את הנתונים כ-JSON
  } catch (err) {
    console.error('Error fetching user types:', err.message);
    res.status(500).send('Internal server error');
  }
});

// הרצת השרת
app.listen(PORT, () => {
  console.log(`Server is running on port:${PORT}`);
});



