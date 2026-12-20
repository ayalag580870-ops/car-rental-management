


import mongoose from 'mongoose';
import  User  from '../models/user.js';
import jwt from 'jsonwebtoken'

//התחברות
export const signIn = (req, res) => {
    const { identity, phone, password } = req.params;


    User.findOne({ identity: identity, phone: phone, password: password })
        .then(user => {
            // כשמשתמש חדש ולא נמצא נעביר אותו לפונקצית הרשמה בריאקט
            if (!user) {
                return res.status(404).send({ error: 'user not found' })
            }
            const token = jwt.sign(
                { username: user.userName, phone },
                process.env.SECRET,
                {
                    expiresIn: '1hr',
                }
            )
            console.log("Generated Token:", token);
            res.status(200).send({ user, token })
        })
        .catch(error => {
            return res.status(500).send({ error: error.message })
        })

}

//הרשמה

export const signUp = (req, res) => {

    const { userName, identity, phone, password, creditCardNumber, valid, cvv } = req.body

    const newUser = new User(
        {
            // _id: new mongoose.Types.ObjectId(),
            userName,
            identity,
            phone,
            password,
            creditCardNumber,
            valid,
            cvv,
            userTypeId: "67939fb90a80878045becee8"
        })

        

    newUser.save()
        .then(user => {
            const token = jwt.sign(
                { username: user.userName, phone },
                process.env.SECRET,
                {
                    expiresIn: '1hr',
                }
            )
            console.log("Generated Token:", token);
            res.status(200).send({user, token});
        }
        ).catch(error => {
            console.error('Error during sign up:', error);
            res.status(500).send({ message: 'Sign up failed', error: error.message });

        })

}



















