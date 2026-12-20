import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from 'primereact/floatlabel';
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"; // ייבוא רכיב דיאלוג
import swal from "sweetalert";
import { useLocation } from "react-router-dom"; // גישה לנתיב הנוכחי ב-URL
import '../Style/dialog-style.css'
import { useNavigate } from "react-router-dom";
import { addCar } from "../api";
import { InputNumber } from "primereact/inputnumber";
import { RadioButton } from 'primereact/radiobutton';
import { Dropdown } from 'primereact/dropdown';
import { getDriveTypes } from "../api";
import { getModelTypes } from "../api";
import { getCarTypes } from "../api";


export const AddCar = () => {
    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const [isGears, setIsGears] = useState(true); // מצב לבחירת סוג ההילוכים
    const [driveTypes, setDriveTypes] = useState([]); // מצב לבחירת סוג ההנעה
    const [selectedDriveType, setSelectedDriveType] = useState(null); // מצב לבחירת סוג ההנעה שנבחר

    const [modelTypes, setModelTypes] = useState([]); // מצב לבחירת סוג מודל
    const [selectedModelType, setSelectedModelType] = useState(null); // מצב לבחירת סוג מודל שנבחר

    const [carTypes, setCarTypes] = useState([]); // מצב לבחירת סוג רכב 
    // const [selectedCarType, setSelectedCarType] = useState(null); // מצב לבחירת סוג רכב שנבחר

    const [file, setFile] = useState(null);


    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();


    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /addCar
    useEffect(() => {
        if (location.pathname === "/addCar") {
            setVisible(true); // פותח את הדיאלוג
        }



        getDriveTypes()
            .then(x => {
                console.log(x);
                setDriveTypes(x.data);
            })
            .catch(err => {
                console.log(err);
            })


        getModelTypes()
            .then(x => {
                console.log(x);
                setModelTypes(x.data);
            })
            .catch(err => {
                console.log(err);
            })

        getCarTypes()
            .then(x => {
                console.log(x);
                setCarTypes(x.data);
            })
            .catch(err => {
                console.log(err);
            })

    }, [location]); // מתבצע כאשר הנתיב (path) משתנה

    const hideDialog = () => {
        setVisible(false); // סגירת הדיאלוג
        navigate('/cars')
    };

    const send = (aC) => {
        aC.preventDefault()


        const newCar = new FormData();
        newCar.append("licensePlateNumber", aC.target.licensePlateNumber.value);
        newCar.append("modelId", selectedModelType._id);
        newCar.append("numberOfSeats", aC.target.numberOfSeats.value);
        newCar.append("image", file);  // 👈 שולחים את הקובץ
        newCar.append("year", aC.target.year.value);
        newCar.append("isGears", isGears);
        newCar.append("driveTypeId", selectedDriveType);
        newCar.append("pricePerHour", aC.target.pricePerHour.value);
        newCar.append("consumptionPerKm", aC.target.consumptionPerKm.value);
        newCar.append("remainingInLiters", aC.target.remainingInLiters.value);
        newCar.append("street", aC.target.street.value);
        newCar.append("city", aC.target.city.value);


        console.log("FormData Sent:", newCar);



        //לשלוח formData 
        addCar(newCar)
            .then(x => {
                console.log(x)
                hideDialog()
                swal('!!!הרכב נוסף בהצלחה')
                navigate(`/cars`)
            })
            .catch(err => {
                console.log(err)
            })
    }


    const validateInput = (e) => {
        const input = e.target;
        const value = input.value;

        input.setCustomValidity(""); // ביטול הודעת שגיאה מותאמת אישית

        if (input.id === "year" && !/^[0-9]{4}$/.test(value)) {
            input.setCustomValidity("הכנס שנה בת 4 ספרות")
        }

    };
    // פונקציה מותאמת אישית להצגת חברה, מודל ותיאור סוג הרכב בקומבו בוקס של סוג המודל
    const modelTemplate = (option) => {
        if (!option) return '';
        const carType = carTypes.find(type => type._id === option.carTypeId);
        const carTypeDescription = carType ? carType.description : '';
        return `${option.company} ${option.model} ${carTypeDescription}`;
    };

    return (
        <>
            {/* רכיב דיאלוג */}
            <Dialog
                header={
                    <div>
                        הוספת רכב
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
                <div className="dialog-content">
                    <form onSubmit={aC => send(aC)} encType="multipart/form-data" >

                        <FloatLabel>
                        
                            <label htmlFor="licensePlateNumber" >הכנס מספר רישוי <span style={{ color: 'red' }}>*</span></label>
                            <InputText id="licensePlateNumber" name="licensePlateNumber"
                                maxLength={12}
                                required
                            />
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <Dropdown className="p-dropdown" id="modelId" name="modelId" value={selectedModelType} options={modelTypes} onChange={(e) => setSelectedModelType(e.value)} itemTemplate={modelTemplate} valueTemplate={modelTemplate} placeholder="בחר מודל *" style={{ width: '100%' }} />
                            <label htmlFor="modelId">הכנס  מודל<span style={{ color: 'red' }}>*</span></label>
                        </FloatLabel>

                        <br />

                      

                        <FloatLabel>
                            <label htmlFor="numberOfSeats">הכנס מספר מושבים <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="numberOfSeats" name="numberOfSeats"
                                required
                            />
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                        <label htmlFor="image">בחר תמונת רכב <span style={{ color: 'red' }}>*</span></label>
                            <input
                                type="file"
                                accept="image/*"
                                id="image"
                                name="image"
                                onChange={(e) => setFile(e.target.files[0])}
                                style={{ width: '100%', padding: '8px', border: '1px solid #ced4da', borderRadius: '4px' }}
                                required
                            />
                            {file && <small style={{ color: "gray" }} >נבחרה: {file.name}</small>}
                        </FloatLabel>

                        <br />
                        <FloatLabel>
                            <label htmlFor="year">הכנס שנה<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="year" name="year"
                                pattern="^[0-9]{4}$"
                                title="הכנס שנה בת 4 ספרות"
                                required
                                onChange={validateInput}
                            />
                        </FloatLabel>
                        <br />

                        <div className="radio-group">
                            <div className="radio-option">
                                <RadioButton inputId="manual" name="isGears" value={true} onChange={(e) => setIsGears(e.value)} checked={isGears === true} />
                                <label htmlFor="manual">ידני</label>
                            </div>
                            <div className="radio-option">
                                <RadioButton inputId="automatic" name="isGears" value={false} onChange={(e) => setIsGears(e.value)} checked={isGears === false} />
                                <label htmlFor="automatic">אוטומטי</label>
                            </div>
                        </div>
                        <br />
                        <FloatLabel>
                            <label htmlFor="driveTypeId">הכנס סוג הנעה<span style={{ color: 'red' }}>*</span></label>
                            <Dropdown className="p-dropdown" id="driveTypeId" name="driveTypeId" value={selectedDriveType} options={driveTypes} onChange={(e) => setSelectedDriveType(e.value)} optionLabel="description" optionValue="_id" placeholder="בחר סוג הנעה *" style={{ width: '100%' }} />
                        </FloatLabel>

                        <br />

                        <FloatLabel>
                            <label htmlFor="pricePerHour">הכנס מחיר לשעה <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="pricePerHour" name="pricePerHour"
                                required
                            />
                        </FloatLabel>
                        <br />
                        <FloatLabel>
                            <label htmlFor="consumptionPerKm">הכנס צריכה לקמ"ש <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="consumptionPerKm" name="consumptionPerKm"
                                required
                            />
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <label htmlFor="remainingInLiters">הכנס יתרה בליטרים <span style={{ color: 'red' }}>*</span></label>
                            <InputNumber id="remainingInLiters" name="remainingInLiters"
                                required
                            />
                        </FloatLabel>
                        <br />
                        <FloatLabel>
                            <label htmlFor="street">הכנס רחוב<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="street" name="street"
                                maxLength={30}
                                required
                            />
                        </FloatLabel>
                        <br />

                        <FloatLabel>
                            <label htmlFor="city">הכנס עיר<span style={{ color: 'red' }}>*</span></label>
                            <InputText id="city" name="city"
                                maxLength={30}
                                required
                            />
                        </FloatLabel>

                        <br />
                        <Button type="submit" label="הוסף" />

                    </form>
                </div>
            </Dialog>
        </>
    );
};


