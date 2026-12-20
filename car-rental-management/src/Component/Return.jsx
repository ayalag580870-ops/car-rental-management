

import React, { useState, useEffect, useRef } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from 'primereact/floatlabel';
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"; // ייבוא רכיב דיאלוג
import swal from "sweetalert";
import { useLocation } from "react-router-dom"; // גישה לנתיב הנוכחי ב-URL
import '../Style/dialog-style.css'
import { useNavigate } from "react-router-dom";
import { makeReturn } from "../api";
import { InputNumber } from "primereact/inputnumber";
import { RadioButton } from "primereact/radiobutton";
import { useSelector } from "react-redux";

export const Return = () => {

    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const [visible2, setVisible2] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();
    const { rowData } = location.state;
    const [isPaidInSecure, setIsPaidInSecure] = useState(true); // מצב לבחירת אופן התשלום
    const [finalPrice, setFinalPrice] = useState(0); // מצב לסיכום התשלום
    const [currentDate, setCurrentDate] = useState(null);
    const formRef = useRef(null);

    const [remaining, setRemaining] = useState(0);
    const [currentCity, setCurrentCity] = useState('');
    const [currentStreet, setCurrentStreet] = useState('');

    const token = useSelector(state => state.user.token);






    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /updateCar
    useEffect(() => {
        if (location.pathname === "/displayBorrow/returnBorrow") {
            setVisible(true); // פותח את הדיאלוג
        }
        console.log(rowData)
    }, [location.pathname]); // מתבצע כאשר הנתיב משתנה


    useEffect(() => {
        if (currentDate) {
            const borrowDate = new Date(`${rowData.borrowDate}T${rowData.borrowHour}`);
            calculatePrice(currentDate, borrowDate);
        }
    }, [currentDate]);


    const hideDialog = () => {
        setVisible(false); // סגירת הדיאלוג
       navigate('/displayBorrow')
        
    };

    const hideDialog2 = () => {
        setVisible2(false); // סגירת הדיאלוג
        navigate('/displayBorrow/returnBorrow')
    };

    const send = (P) => {
        P.preventDefault();



        // ערכי ברירת מחדל ריקים לשדות פרטי האשראי
        let cardHolderId = '';
        let creditCardNumber = '';
        let valid = '';
        let cvv = '';

        // אם המשתמש בחר לשלם בכרטיס אחר, נעדכן את הערכים מהטופס
        if (!isPaidInSecure) {
            cardHolderId = P.target.cardHolderId.value;
            creditCardNumber = P.target.creditCardNumber.value;
            valid = P.target.valid.value;
            cvv = P.target.cvv.value;
        }



        // שליחת פרטי החזרה לשרת
        const returnDetails = {
            userId: rowData.userId,
            carId: rowData.carId,
            borrowId: rowData._id,
            returnDate: currentDate.toLocaleDateString('he-IL'), // פורמט תאריך
            returnHour: currentDate.toLocaleTimeString('he-IL'), // פורמט שעה
            remaining: remaining,
            currentCity: currentCity,
            currentStreet: currentStreet,
            amountDue: finalPrice,
            isPaidInSecure: isPaidInSecure,
            cardHolderId: cardHolderId,
            creditCardNumber: creditCardNumber,
            valid: valid,
            cvv: cvv
        };


        makeReturn(token, returnDetails)
            .then(response => {
                console.log(response);
                hideDialog2();
                swal('!!!החזרה בוצעה בהצלחה');
                navigate(`/displayBorrow`);
            })
            .catch(err => {
                console.log(err);
            });

    };



    const validateInput = (e) => {
        const input = e.target;
        const value = input.value;

        // ביטול השגיאות האוטומטיות
        input.setCustomValidity("");

        // בדיקת תוקף הפורמט עבור מספר זהות
        if (input.id === "cardHolderId" && !/^[0-9]{9}$/.test(value)) {
            input.setCustomValidity("הכנס מספר זהות עם 9 ספרות בלבד");
        }

        // בדיקת תוקף הפורמט עבור תוקף
        if (input.id === "valid" && !/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
            input.setCustomValidity("הכנס תוקף בתבנית MM/YY");
        }
    };


    //פה אני רוצה לחשב את המחיר הסופי לפי מספר שעות ולא רק לפי מספר ימים כלומר תחשב גם את הימים לפי שעות כי התשלום הוא לפי שעה. תעדכן לי זאת בקוד 
    const calculatePrice = (returnDate, borrowDate) => {


        console.log("תאריך השאלה ותאריך החזרה", returnDate, borrowDate)

        const timeDiff = Math.abs(returnDate - borrowDate);
        console.log(timeDiff)

        const diffHours = timeDiff / (1000 * 60 * 60); // חישוב מספר השעות כולל חלקי שעה
        console.log(diffHours)


        const pricePerHour = rowData.carId.pricePerHour; // מחיר לשעה
        console.log("מחיר לשעה", pricePerHour)


        let totalPrice = diffHours * pricePerHour;
        console.log("מחיר סופי", totalPrice)


        console.log("יתירה", remaining)

        console.log(rowData)

        if (remaining > rowData.carId.remainingInLiters) {

            //זיכוי לפי היתרה בליטרים
            totalPrice -= ((remaining - rowData.carId.remainingInLiters) * rowData.carId.driveTypeId.pricePerLiter)
            console.log("זכות", totalPrice)
        }
        else if (remaining < rowData.carId.remainingInLiters) {

            //חובה לפי היתירה בליטרים
            totalPrice += ((rowData.carId.remainingInLiters - remaining) * rowData.carId.driveTypeId.pricePerLiter)
            console.log("חובה", totalPrice)
        }

        totalPrice = parseFloat(totalPrice.toFixed(3));

        console.log("מחיר סופי 3 נקודות אחרי", totalPrice)

        setFinalPrice(totalPrice);

        // console.log(finalPrice)
    };

    // טיפול בשליחת הטופס בדיאלוג הראשון
    const handleFirstDialogSubmit = (R) => {
        R.preventDefault();
        const form = R.target;

        if (form.checkValidity()) {
            const now = new Date();
            setCurrentDate(now); // עדכון ה-state
            setVisible(false)
            setVisible2(true);
        } else {
            form.reportValidity();
        }
    };

    // טיפול בשליחת הטופס בדיאלוג השני
    const handleSecondDialogSubmit = (P) => {
        P.preventDefault();
        const form = P.target;

        if (form.checkValidity()) {
            send(P);
        } else {
            form.reportValidity();
        }
    };

    return (
        <>
            {/* רכיב דיאלוג */}
            <Dialog
                header={
                    <div>
                        תהליך החזרה
                        <Button 
                        
                            icon="pi pi-times"
                            onClick={hideDialog}
                            className="close-button" // קלאס מותאם אישית
                        />
                    </div>
                }
                visible={visible}
                onHide={hideDialog}
                closable={false}
                modal={false} //ללא שכבה אפורה
            >
                <div className="dialog-content">
                    <form onSubmit={handleFirstDialogSubmit}>
                        <FloatLabel>
                            <label htmlFor="remaining">יתרה נוכחית<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="remaining" name="remaining" required onChange={(e) => setRemaining(parseFloat(e.target.value))}/>
                          
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <label htmlFor="currentCity">עיר נוכחית<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="currentCity" name="currentCity" required maxLength={30} onChange={(e) => setCurrentCity(e.target.value)}/>
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <label htmlFor="currentStreet">רחוב נוכחי<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="currentStreet" name="currentStreet" required maxLength={30} onChange={(e) => setCurrentStreet(e.target.value)}/>
                        </FloatLabel>
                        <br />


                        <div className="radio-group">
                            <div className="radio-option">
                                <RadioButton inputId="reserved" name="isPaidInSecure" value={true} onChange={(e) => setIsPaidInSecure(e.value)} checked={isPaidInSecure === true} />
                                <label htmlFor="reserved">לחייב בכרטיס שמור</label>
                            </div>
                            <div className="radio-option">
                                <RadioButton inputId="notReserved" name="isPaidInSecure" value={false} onChange={(e) => setIsPaidInSecure(e.value)} checked={isPaidInSecure === false} />
                                <label htmlFor="notReserved">לחייב בכרטיס אחר</label>
                            </div>
                        </div>


                        <Button type="submit" label="חשב מחיר"  />

                    </form>
                </div>
            </Dialog>

            <Dialog
                header={
                    <div>
                        סיכום תשלום
                        <Button
                            icon="pi pi-times"
                            onClick={hideDialog2}
                            className="close-button" // קלאס מותאם אישית

                        />
                        {isPaidInSecure === true && (
                            <p style={{ color: "#55cec0", fontSize: "15px", fontWeight: "2px" }} disabled={isPaidInSecure === false}>!התשלום יחוייב בכרטיס אשראי השמור במערכת</p>
                        )}

                        <p> לתשלום: {finalPrice} ש"ח </p>

                    </div>

                }
                visible={visible2}
                onHide={hideDialog2}
                closable={false}
            >

                <div className="dialog-content" >
                    <form onSubmit={handleSecondDialogSubmit} >

                        {isPaidInSecure === false && (
                            <>
                                <FloatLabel>
                                    <label htmlFor="cardHolderId" >הכנס ת.ז של בעל הכרטיס<span style={{ color: 'red' }}>*</span></label>
                                    <InputText id="cardHolderId" name="cardHolderId"
                                        pattern="^[0-9]{9}$"
                                        title="הכנס מספר זהות עם 9 ספרות בלבד"
                                        required
                                        onChange={validateInput}>
                                    </InputText>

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
                            </>
                        )}

                        <Button type="submit" label="אישור" />

                    </form>
                </div>
            </Dialog>

        </>
    );
};







