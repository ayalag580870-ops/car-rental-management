
import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from 'primereact/floatlabel';
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"; // ייבוא רכיב דיאלוג
import swal from "sweetalert";
import { useLocation } from "react-router-dom"; // גישה לנתיב הנוכחי ב-URL
import '../Style/dialog-style.css'
import { useNavigate } from "react-router-dom";
import { makeBorrow } from "../api";
import { Calendar } from "primereact/calendar";
import { useSelector } from "react-redux";


export const MakeBorrow = () => {

    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();
    const { car } = location.state;
    const user = useSelector(state => state.user);


    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /updateCar
    useEffect(() => {
        if (location.pathname === "/makeBorrow") {
            setVisible(true); // פותח את הדיאלוג
        }


    }, [location.pathname]); // מתבצע כאשר ה- או הנתיב משתנים

    const hideDialog = () => {
        setVisible(false); // סגירת הדיאלוג
        navigate('/carDetails')
    };

    const send = (mB) => {
        mB.preventDefault()

        // קבלת ערכי התאריך והשעה מהטופס
        const date = mB.target.date.value;
        const hour = mB.target.hour.value;

       

        //שליחת השאלה לשרת
        const borrowDetails = {
            carId: car._id,
            userId: user._id,
            borrowDate: date,
            borrowHour: hour
        };


      

        makeBorrow(user.token, borrowDetails)
            .then(x => {
                console.log(x)
                hideDialog()
                swal('!!!השאלה בוצעה בהצלחה')
                navigate(`/displayBorrow`)
            })
            .catch(err => {
                console.log(err)
            })
    }

    // אתחול התאריך והשעה הנוכחיים
    const now = new Date();
    const currentDate = now.toISOString().split('T')[0]; // פורמט YYYY-MM-DD
    const currentHour = now.toTimeString().split(' ')[0]; // פורמט HH:MM:SS


    return (
        <>
            {/* רכיב דיאלוג */}
            <Dialog
                header={
                    <div>
                        ביצוע השאלה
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
            >
                <div className="dialog-content" >
                    <form onSubmit={mB => send(mB)} >

                        <FloatLabel>
                            <InputText id="licensePlateNumber" name="licensePlateNumber"
                                value={car.licensePlateNumber}
                                required
                                disabled={true}
                            //לבדוק
                            // onChange={validateInput}
                            />
                            <label htmlFor="licensePlateNumber" >מספר רישוי<span style={{ color: 'red', fontSize: '8px' }}>*</span></label>
                        </FloatLabel>
                        <br />
                        <label style={{ fontSize: '12px' }}> בחר תאריך השאלה<span style={{ color: 'red' }}>*</span></label>
                        <FloatLabel>
                    
                            <InputText id="date" name="date"
                                value={currentDate}
                                disabled={true}
                                required
                            />

                        </FloatLabel>
                        <br />

                        <label style={{ fontSize: '12px' }}> בחר שעת השאלה<span style={{ color: 'red' }}>*</span></label>
                        <FloatLabel>
                           

                            <InputText id="hour" name="hour"
                                value={currentHour}
                                disabled={true}
                                required
                            />

                        </FloatLabel>


                        <br />
                        <Button type="submit" label="השאל" />

                    </form>
                </div>
            </Dialog>
        </>
    );
};


