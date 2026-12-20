import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Fuel, Flame, Zap, BatteryCharging, HelpCircle, CheckCircle } from 'lucide-react'; // ייבוא אייקונים מ-lucide-react
import '../Style/cars-style.css';
import { useNavigate } from "react-router"
import { Tooltip } from 'primereact/tooltip';
import { useSelector } from 'react-redux';

export const CarDetails = () => {
    const location = useLocation();
    const { car } = location.state;
    const navigate = useNavigate();
    const token = useSelector(state => state.user.token);


    
    useEffect(() => {
        if (!token) {navigate('/signIn'); return};
    }, []);
    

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

    return (
        <div className="center-container" >
            <Card className="card" style={{ borderColor: car.isAvailable ? '#066858' : 'rgba(221, 26, 26, 0.84)', borderWidth: '3px' }}>
                <div className="card-body">
                <img src={`http://localhost:3001/uploads/${car.image}`}  alt={car.modelId.company} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                    <h2>{car.modelId.company}</h2>
                    <h3>{car.modelId.model}</h3>
                    <div className="inline-fields">
                        <p><em>{car.year} </em></p>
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
                   
                   {/* להוסיף tooltype להסבר */}
                   <div className="inline-fields">
                        <Tooltip target=".price-per-hour" content="מחיר לשעה" position="top" />
                        <p className="price-per-hour">{car.pricePerHour}</p>
                        
                        <Tooltip target=".consumption-per-km" content="צריכה לקמ'ש" position="top" />
                        <p className="consumption-per-km">{car.consumptionPerKm}</p>
                        
                        <Tooltip target=".remaining-in-liters" content="יתרה בליטרים" position="top" />
                        <p className="remaining-in-liters">{car.remainingInLiters}</p>
                    </div>

                    <Button disabled={car.isAvailable===false} className="button" label="ביצוע השאלה" icon={<CheckCircle className="custom-icon" />} onClick={() => navigate(`/makeBorrow`,{ state: { car } } )} />
                </div>
            </Card>
        </div>
    );
};