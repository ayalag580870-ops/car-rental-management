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
import { RadioButton } from 'primereact/radiobutton';
import { getDriveTypes } from "../api";
import { updatedCar } from "../api";

export const UpdateCar = () => {
    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const [driveTypeDescription, setDriveTypeDescription] = useState(''); // מצב לתיאור סוג ההנעה
    const [isGears, setIsGears] = useState(null); // מצב עבור סוג ההילוכים
    // const token = useSelector(state => state.user.token);

    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();
    const { car } = location.state;
    const [file, setFile] = useState(null);


    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /updateCar
    useEffect(() => {
        if (location.pathname === "/updateCar") {
            setVisible(true); // פותח את הדיאלוג
        }

        // הגדרת סוג ההילוכים במצב
        setIsGears(car.isGears);

        //עבור הצגת תיאור סוג הנעה
        getDriveTypes()
            .then((res) => {
                const descriptionDrive = res.data.find(dt => dt._id === car.driveTypeId._id);
                if (descriptionDrive) {
                    setDriveTypeDescription(descriptionDrive.description);
                }
            })
            .catch((err) => {
                console.log(err);
            });

    }, [car.driveTypeId, location.pathname]); // מתבצע כאשר ה-driveTypeId או הנתיב משתנים



    const hideDialog = () => {
        setVisible(false); // סגירת הדיאלוג
        navigate('/cars')
    };

    const send = (uC) => {
        uC.preventDefault()



       

      // יצירת אובייקט FormData
        const updateCar = new FormData();
        updateCar.append("numberOfSeats", uC.target.numberOfSeats.value);
        updateCar.append("pricePerHour", uC.target.pricePerHour.value);
        updateCar.append("consumptionPerKm", uC.target.consumptionPerKm.value);
        updateCar.append("street", uC.target.street.value);
        updateCar.append("city", uC.target.city.value);
        if (file) {
            updateCar.append("image", file); // הוספת התמונה
        }




        updatedCar(updateCar, car._id)
            .then(x => {
                console.log(x)
                hideDialog()
                swal('!!!הרכב עודכן בהצלחה')
                navigate(`/cars`)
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
                        עדכון רכב
                        <Button
                            icon="pi pi-times"
                            onClick={hideDialog}
                            className="close-button" // קלאס מותאם אישית
                        />
                    </div>
                }
                style={{height:'36rem'}}
                visible={visible}
                onHide={hideDialog}
                closable={false}
                modal={false} //ללא שכבה אפורה
            >
                <div className="dialog-content" >
                    <form onSubmit={uC => send(uC)} >

                        <FloatLabel>
                            <InputText id="licensePlateNumber" name="licensePlateNumber"
                                value={car.licensePlateNumber}
                                disabled={true}
                            />
                        </FloatLabel>


                        

                        <br />

                        <FloatLabel>
                            <InputText id="modelId" name="modelId"
                                value={car.modelId.company}
                                disabled={true}
                            />
                        </FloatLabel>

                        <br />



                        <FloatLabel>
                            <label htmlFor="numberOfSeats">עדכן מספר מושבים <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="numberOfSeats" name="numberOfSeats"
                                value={car.numberOfSeats}
                                required
                            />
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <label htmlFor="image">עדכן תמונת רכב <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="file"
                                accept="image/*"
                                id="image"
                                name="image"
                                onChange={(e) => setFile(e.target.files[0])}
                                style={{ width: '100%', padding: '8px', border: '1px solid #ced4da', borderRadius: '4px' }}
                                // required
                            />
                            {file && <small style={{ color: "gray" }} >נבחרה: {file.name}</small>}
                        </FloatLabel>

                        <br />
                        <FloatLabel>
                            <InputText id="year" name="year"
                                value={car.year}
                                disabled={true}
                            />
                        </FloatLabel>
                        <br />

                        <div className="radio-group">
                            <div className="radio-option">
                                <RadioButton inputId="manual" name="isGears" value={true} checked={isGears === true} disabled={true} />
                                <label htmlFor="manual">ידני</label>
                            </div>
                            <div className="radio-option">
                                <RadioButton inputId="automatic" name="isGears" value={false} checked={isGears === false} disabled={true} />
                                <label htmlFor="automatic">אוטומטי</label>
                            </div>
                        </div>
                        <br />

                        <FloatLabel>
                            <InputText id="driveTypeId" name="driveTypeId"
                                value={driveTypeDescription}
                                disabled={true}
                            />
                        </FloatLabel>

                        <br />

                        <FloatLabel>
                            <label htmlFor="pricePerHour">עדכן מחיר לשעה <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="pricePerHour" name="pricePerHour"
                                value={car.pricePerHour}
                                required
                            />
                        </FloatLabel>
                        <br />
                        <FloatLabel>
                            <label htmlFor="consumptionPerKm">עדכן צריכה לקמ"ש <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="consumptionPerKm" name="consumptionPerKm"
                                value={car.consumptionPerKm}
                                required
                            />
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <label htmlFor="remainingInLiters">עדכן יתרה בליטרים <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="remainingInLiters" name="remainingInLiters"
                                value={car.remainingInLiters}
                                required
                            />
                        </FloatLabel>
                        <br />
                        <FloatLabel>
                            <label htmlFor="street">עדכן רחוב<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="street" name="street"
                                defaultValue={car.street}
                                maxLength={30}
                                required
                            />
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <label htmlFor="city">עדכן עיר<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="city" name="city"
                                defaultValue={car.city}
                                maxLength={30}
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


