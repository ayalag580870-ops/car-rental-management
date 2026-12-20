
import { useLocation } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Fuel, Flame, Zap, BatteryCharging, HelpCircle, Trash2 } from 'lucide-react'; // ייבוא אייקונים מ-lucide-react
import '../Style/cars-style.css';
import { useNavigate } from "react-router"
import { deleteCar } from '../api';
import Swal from 'sweetalert2'; // ייבוא SweetAlert2
import React from "react";


export const DeleteCar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { car } = location.state;
   

    // פונקציה לבחירת האייקון בהתאם לסוג ההנעה
    const getDriveTypeIcon = (driveType) => {
        switch (driveType) {
            case 'דלק':
                return <Fuel />;
            case 'סולר':
                return <Flame />;
            case 'חשמל':
                return <Zap />;
            case 'היברידי':
                return <BatteryCharging />;
            default:
                return <HelpCircle />;
        }
    };


    const makeDelete = async () => {
        Swal.fire({
            title: `האם אתה בטוח שברצונך למחוק את רכב מספר: ${car.licensePlateNumber}?`,
            text: "!לא תוכל לשחזר את הפעולה הזו",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#066858',
            cancelButtonColor: '#066858',
            confirmButtonText: 'מחק',
            cancelButtonText: 'ביטול'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteCar(car._id);
                    Swal.fire(
                        '!נמחק',
                        'הרכב נמחק בהצלחה',
                        'success'
                    );
                    navigate('/cars'); // חזרה לרשימת הרכבים לאחר המחיקה
                } catch (error) {
                    Swal.fire(
                        '!שגיאה',
                        'לא ניתן למחוק רכב תפוס',
                        'error'
                    );
                    console.log('failed to delete car, check the  availability car', error);
                }
            }
        });
    };


    return (
        <div className="center-container" >
            <Card className="card" style={{ borderColor: car.isAvailable ? '#066858' : 'rgba(221, 26, 26, 0.84)', borderWidth: '3px' }}>
                <div className="card-body" >
                <img src={`http://localhost:3001/uploads/${car.image}`} alt={car.modelId.company} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />

                    <h2>{car.modelId.company}</h2>
                    <h3>{car.modelId.model}</h3>
                    <div className="inline-fields">
                        <p> <em>{car.year} </em></p>
                        <p dir="rtl">רישוי: <span dir="ltr"> {car.licensePlateNumber} </span> </p>
                    </div>
                    <div className="inline-fields">
                        {/* אייקון לסוג הנעה */}
                        <span style={{ fontSize: '1.5rem', color: '#066858' }}>
                            {getDriveTypeIcon(car.driveTypeId.description)}
                        </span>
                        <p>{car.isGears ? 'ידני' : 'אוטומטי'} </p>
                        <p dir="rtl"><span dir="ltr">{car.numberOfSeats}</span> מקומות</p>
                        <p>{car.modelId.carTypeId.description}</p>
                    </div>
                    <div className="inline-fields">
                        <p>{car.city}</p>
                        <p>{car.street}</p>
                    </div>

                    <div className="inline-fields">
                        <p>{car.pricePerHour}</p>
                        <p>{car.consumptionPerKm}</p>
                        <p>{car.remainingInLiters}</p>
                    </div>
                    <Button className="button" label="מחק" icon={<Trash2 size={16} className="custom-icon" />} onClick={() => makeDelete()} />

                </div>
            </Card>
        </div>
    );
};

