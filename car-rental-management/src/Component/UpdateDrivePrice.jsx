
import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from 'primereact/floatlabel';
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"; // ייבוא רכיב דיאלוג
import swal from "sweetalert";
import { useLocation } from "react-router-dom"; // גישה לנתיב הנוכחי ב-URL
import '../Style/dialog-style.css'
import { useNavigate } from "react-router-dom";
import { InputNumber } from "primereact/inputnumber";
import { updatedCar } from "../api";


export const UpdateDrivePrice = () => {

    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();
    const { rowData } = location.state;



    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /updateCar
    useEffect(() => {
        if (location.pathname === "/displayDriveTypes/updateDrivePrice") {
            setVisible(true); // פותח את הדיאלוג

        }


    }, [location.pathname]); // מתבצע כאשר ה- או הנתיב משתנים



    const hideDialog = () => {
        setVisible(false); // סגירת הדיאלוג
        // navigate('/displayDriveTypes')
        navigate('/displayDriveTypes', { state: { updated: true } });
    };

    const send = (uP) => {
        uP.preventDefault()


        //שליחת המחיר המעודכן לשרת
        const updatedDrivePrice = {
            description:rowData.description,
            pricePerLiter:uP.target.pricePerLiter.value ,
        };


        updatedCar(updatedDrivePrice, rowData._id)
            .then(x => {
                console.log(x)
               
                hideDialog()
                swal('!!!המחיר עודכן בהצלחה')
                navigate('/displayDriveTypes')
            })
            .catch(err => {
                console.log(err)
            })
    }

    return (
        <>
            {/* רכיב דיאלוג */}
            <Dialog
                header={
                    <div>
                        עדכון מחירון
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
                <div className="dialog-content" >
                    <form onSubmit={uP => send(uP)} >

                        <FloatLabel>
                            <InputText id="description" name="description"
                                value={rowData.description}
                                disabled={true}
                            />
                        </FloatLabel>

                        <br />

                        <FloatLabel>
                        <label htmlFor="pricePerLiter">עדכן מחיר לליטר <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="pricePerLiter" name="pricePerLiter"
                            value={ rowData.pricePerLiter} 
                                required
                            />
                        </FloatLabel>

                        <br />
                        <Button type="submit" label="עדכן" />

                    </form>
                </div>
            </Dialog>
        </>
    );
};


