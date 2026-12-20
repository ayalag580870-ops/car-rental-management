import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from 'primereact/floatlabel';
import { Password } from 'primereact/password';
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"; // ייבוא רכיב דיאלוג
import swal from "sweetalert";
import { useLocation } from "react-router-dom"; // גישה לנתיב הנוכחי ב-URL
import { Link, NavLink } from 'react-router-dom'
import '../Style/dialog-style.css'
import { signIn } from "../api";
import { useNavigate } from "react-router-dom";

import { useDispatch } from "react-redux";
import { setUser, setToken } from "../Redux/UserSlice.js";



export const SignIn = () => {
    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();
    const dispatch = useDispatch()

    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /signIn
    useEffect(() => {
        if (location.pathname === "/signIn") {
            setVisible(true); // פותח את הדיאלוג
        }
    }, [location]); // מתבצע כאשר הנתיב (path) משתנה

    const hideDialog = () => {
        setVisible(false); // סגירת הדיאלוג
        navigate('/home')
    };

    const send = (sI) => {
        sI.preventDefault();
        signIn(sI.target[0].value, sI.target[1].value, sI.target[2].value)
            .then(x => {
                console.log(x)
               
                hideDialog(); //סגירת דיאלוג
                swal(`!שלום ${x.data.user.userName}`, 'הצלחת להתחבר! שמחים לראותך שוב');
                const token = x.data.token; // ודאי שהטוקן נמצא במיקום הנכון
                dispatch(setToken(token))
                dispatch(setUser(x.data.user))

                navigate(`/cars`);
            })
            .catch(err => {
                console.log(err)
                hideDialog();
                navigate(`/signUp`);
            })
    };

    const validateInput = (e) => {
        const input = e.target;
        const value = input.value;

        input.setCustomValidity(""); // ביטול הודעת שגיאה מותאמת אישית

        if (input.id === "id" && !/^[0-9]{9}$/.test(value)) {
            input.setCustomValidity("הכנס מספר זהות עם 9 ספרות בלבד");
        }

        if (input.id === "ph" && !/^[0-9]{10}$/.test(value)) {
            input.setCustomValidity("הכנס מספר טלפון עם 10 ספרות בלבד");
        }
    };

    return (
        <>
            {/* רכיב דיאלוג */}
            <Dialog
                header={
                    <div>
                        התחברות
                        <Button
                            icon="pi pi-times"
                            onClick={hideDialog}
                            className="close-button" // קלאס מותאם אישית
                        />
                    </div>
                }


                // header="התחברות"  // הגדרת כותרת הדיאלוג
                visible={visible}
                onHide={hideDialog}
                closable={false}
         
            >
                <br />
                <form onSubmit={sI => send(sI)} >

                    <FloatLabel>
                        <label htmlFor="id" >הכנס מספר זהות <span style={{ color: 'red' }}>*</span></label>
                        <InputText id="id"
                            pattern="^[0-9]{9}$"
                            title="הכנס מספר זהות עם 9 ספרות בלבד"
                            required
                            onChange={validateInput}
                        />
                    </FloatLabel>
                    <br />

                    <FloatLabel>
                        <label htmlFor="ph">הכנס טלפון נייד <span style={{ color: 'red' }}>*</span></label>
                        <InputText id="ph"
                            pattern="^[0-9]{10}$"
                            title="הכנס מספר טלפון עם 10 ספרות בלבד"
                            required
                            onChange={validateInput}
                        />
                    </FloatLabel>
                    <br />

                    <FloatLabel >
                    <label htmlFor="pas">הכנס סיסמא</label>

                        <Password 
                            id="pas"
                            maxLength={10}
                            required
                            onChange={validateInput}
                            toggleMask
                            feedback={false}
                            inputClassName="password-input"
                        />

                    </FloatLabel>
                    <br />


                    <Button type="submit" label="שלח" />




                    <div style={{ marginTop: '7px' }}>
                        <Link to="/signUp">
                            <a>הרשמה</a>
                        </Link>
                    </div>



                </form>
            </Dialog>
        </>
    );
};
