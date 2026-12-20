import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from 'primereact/floatlabel';
import { Password } from 'primereact/password';
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"; // ייבוא רכיב דיאלוג
import swal from "sweetalert";
import { useLocation } from "react-router-dom"; // גישה לנתיב הנוכחי ב-URL
import { Link } from "react-router-dom";
import '../Style/dialog-style.css'
import { signUp } from "../api";
import { useNavigate } from "react-router-dom";

import { useDispatch } from "react-redux";
import { setToken, setUser } from "../Redux/UserSlice.js";

// שם משתמש, ת.ז, נייד, סיסמה, מס' אשראי, תוקף, CVV
export const SignUp = () => {

    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();
    const dispatch = useDispatch()

    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /signIn
    useEffect(() => {
        if (location.pathname === "/signUp") {
            setVisible(true); // פותח את הדיאלוג
        }
    }, [location]); // מתבצע כאשר הנתיב (path) משתנה

    const hideDialog = () => {
        setVisible(false); // סגירת הדיאלוג
        navigate('/home')
    };

    const send = (sU) => {
        sU.preventDefault()

        //שליחת המשתמש החדש לשרת
        const newUser = {
            userName: sU.target.userName.value,
            identity: sU.target.id.value,
            phone: sU.target.ph.value,
            password: sU.target.pas.value,
            creditCardNumber: sU.target.creditCardNumber.value,
            valid: sU.target.valid.value,
            cvv: sU.target.cvv.value
        };


        signUp(newUser)
            .then(x => {
                console.log(x)
                hideDialog()
                swal(`!שלום ${x.data.user.userName}`, 'נרשמת בהצלחה')
                const token = x.data.token; 
                dispatch(setToken(token)) 

                dispatch(setUser(x.data.user))

                navigate(`/cars`)

            })
            .catch(err => {

                console.log(err)

            })
    }

    const validateInput = (e) => {
        const input = e.target;
        const value = input.value;

        // ביטול השגיאות האוטומטיות
        input.setCustomValidity(""); // אם אין בעיה עם הקלט, אין צורך בהודעת שגיאה

        // בדיקת תוקף הפורמט עבור מספר זהות
        if (input.id === "id" && !/^[0-9]{9}$/.test(value)) {
            input.setCustomValidity("הכנס מספר זהות עם 9 ספרות בלבד");
        }

        // בדיקת תוקף הפורמט עבור מספר זהות של בעל הכרטיס
        if (input.id === "cardHolderId" && !/^[0-9]{9}$/.test(value)) {
            input.setCustomValidity("הכנס מספר זהות עם 9 ספרות בלבד");
        }

        // בדיקת תוקף הפורמט עבור טלפון
        if (input.id === "ph" && !/^[0-9]{10}$/.test(value)) {
            input.setCustomValidity("הכנס מספר טלפון עם 10 ספרות בלבד");
        }

        // בדיקת תוקף הפורמט עבור תוקף

        if (input.id === "valid" && !/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
            input.setCustomValidity("הכנס תוקף בתבנית MM/YY");
        }
    }

    return <>


        {/* רכיב דיאלוג */}
        <Dialog
            header={
                <div>
                    הרשמה
                    <Button
                        icon="pi pi-times"
                        onClick={hideDialog}
                        className="close-button"
                    />
                </div>
            }


            style={{height:'36rem'}}
            visible={visible}
            onHide={hideDialog}
            closable={false}

        >
            <br />

            <form onSubmit={sU => send(sU)}>


                <FloatLabel>
                    <label htmlFor="userName">הכנס שם משתמש <span style={{ color: 'red' }}>*</span></label>

                    <InputText id="userName" name="userName"
                        maxLength={20}
                        required

                    >

                    </InputText>

                </FloatLabel>
                <br />



                <FloatLabel>
                    <label htmlFor="id">הכנס מספר זהות <span style={{ color: 'red' }}>*</span></label>

                    <InputText id="id" name="id"
                        // maxLength={9}
                        pattern="^[0-9]{9}$"
                        title="הכנס מספר זהות עם 9 ספרות בלבד"
                        required
                        //שימוש שפונקציה
                        onChange={validateInput}>

                    </InputText>

                </FloatLabel>
                <br />



                <FloatLabel>
                    <label htmlFor="ph">הכנס טלפון נייד <span style={{ color: 'red' }}>*</span></label>

                    <InputText id="ph" name="ph"

                        pattern="^[0-9]{10}$"
                        title="הכנס מספר טלפון עם 10 ספרות בלבד"
                        required
                        //שימוש שפונקציה
                        onChange={validateInput}>

                    </InputText>

                </FloatLabel>

                <br />


                <FloatLabel>
                    <label htmlFor="pas">הכנס סיסמא </label>

                    {/* רכיב Password של PrimeReact */}
                    <Password
                        id="pas" name="pas"
                        maxLength={6}
                        minLength={6}
                        required
                        onChange={validateInput}
                        toggleMask
                        feedback={false}  // אם לא רוצים להציג המלצות לגבי סיסמה
                        inputClassName="password-input"
                    />

                </FloatLabel>
                <br />




                <FloatLabel>
                    <label htmlFor="creditCardNumber">הכנס מספר אשראי<span style={{ color: 'red' }}>*</span></label>

                    <InputText id="creditCardNumber" name="creditCardNumber"
                        maxLength={16}

                        required
                    >

                    </InputText>

                </FloatLabel>
                <br />

        
                <FloatLabel>
                <label htmlFor="cardHolderId" >הכנס ת.ז של בעל הכרטיס<span style={{ color: 'red' }}>*</span></label>

                    <InputText id="cardHolderId" name="cardHolderId"
                        pattern="^[0-9]{9}$"
                        title="הכנס מספר זהות עם 9 ספרות בלבד"
                        required
                        onChange={validateInput}>
                    </InputText>

                </FloatLabel>
                 <br/>

                <FloatLabel>
                    <br />

                    <label htmlFor="valid">הכנס תוקף<span style={{ color: 'red' }}>*</span></label>

                    <InputText id="valid" name="valid"
                        required
                        pattern="^(0[1-9]|1[0-2])\/\d{2}$"
                        title="הכנס תוקף בתבנית MM/YY"
                        onChange={validateInput}
                    >

                    </InputText>

                </FloatLabel>

                <br />

                <FloatLabel>
                    <label htmlFor="cvv">cvv<span style={{ color: 'red' }}>*</span></label>

                    <InputText id="cvv" name="cvv"
                        maxLength={3}

                        required

                    >

                    </InputText>

                </FloatLabel>
                <br />


                <Button type="submit" label="שלח" />


                <div style={{ marginTop: '7px' }}>
                    <Link to="/signIn">
                        <a>התחברות</a>
                    </Link>
                </div>

            </form>
        </Dialog>
    </>
}


