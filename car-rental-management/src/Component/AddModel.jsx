import React, { useState, useEffect } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from 'primereact/floatlabel';
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"; // ייבוא רכיב דיאלוג
import swal from "sweetalert";
import { useLocation } from "react-router-dom"; // גישה לנתיב הנוכחי ב-URL
import { Dropdown } from 'primereact/dropdown';
import '../Style/dialog-style.css'
import { addModel } from "../api";
import { useNavigate } from "react-router-dom";
import { getCarTypes } from "../api";
import { useSelector } from "react-redux";

export const AddModel = () => {
    const [visible, setVisible] = useState(false); // מצב להראות או להסתיר את הדיאלוג
    const location = useLocation(); // Hook כדי לקבל את הנתיב הנוכחי
    const navigate = useNavigate();

    const [carTypes, setCarTypes] = useState([]); // מצב לבחירת סוג רכב 
    const [selectedCarType, setSelectedCarType] = useState(null); // מצב לבחירת סוג רכב שנבחר




    // פתיחת הדיאלוג אוטומטית כאשר המשתמש ניגש לעמוד /signIn
    useEffect(() => {
        if (location.pathname === "/displayModels/addModel") {
            setVisible(true); // פותח את הדיאלוג
        }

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
        navigate('/displayModels')
    };

    const send = (aM) => {
        aM.preventDefault();



  //שליחת הדגם החדש לשרת
  const newModel = {
    company: aM.target.company.value,
    model: aM.target.model.value,
    carTypeId: selectedCarType
};

        addModel(newModel)
            .then(x => {

                console.log(x)
                hideDialog(); //סגירת דיאלוג
                swal('!הדגם נוסף בהצלחה');
                navigate(`/displayModels`);
            })
            .catch(err => {
                console.log(err)
                hideDialog();
                //האם כדאי?
                navigate(`/displayModels/addModel`);
            })
    };

    return (
        <>
            {/* רכיב דיאלוג */}
            <Dialog
                header={
                    <div>
                        הוספת דגם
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
                <br />
                <form onSubmit={aM => send(aM)} >

                    <FloatLabel>
                        <label htmlFor="cpmpany" >הכנס חברה<span style={{ color: 'red' }}>*</span></label>
                        <InputText id="company"
                            required name="company"
                        />
                    </FloatLabel>
                    <br />

                    <FloatLabel>
                        <label htmlFor="model">הכנס דגם<span style={{ color: 'red' }}>*</span></label>
                        <InputText id="model"
                            required name="model"
                        />
                    </FloatLabel>
                    <br />


                    <FloatLabel>
                        <label htmlFor="carType">הכנס סוג רכב<span style={{ color: 'red' }}>*</span></label>
                        <Dropdown className="p-dropdown" id="carType"  value={selectedCarType} options={carTypes} onChange={(e) => setSelectedCarType(e.value)} optionLabel="description" optionValue="_id" placeholder="בחר סוג רכב *" style={{ width: '100%' }} />
                    </FloatLabel>

                    <br />

                    <Button type="submit" label="הוסף" />

                </form>
            </Dialog>
        </>
    );
};
