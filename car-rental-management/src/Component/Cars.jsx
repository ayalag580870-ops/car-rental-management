import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { useNavigate } from 'react-router';
import { Tooltip } from 'primereact/tooltip';
import { Fuel, Flame, Zap, BatteryCharging, HelpCircle } from 'lucide-react';
import '../Style/cars-style.css';
import { getCars, getModelTypes, getDriveTypes, getCarTypes } from '../api';
import swal from "sweetalert";
import { useSelector } from 'react-redux';


export const Car = () => {
    const navigate = useNavigate();
    const [allCars, setAllCars] = useState([]);
    const [cars, setCars] = useState([]);
    const [selectedOuterOption, setSelectedOuterOption] = useState(null);
    const [innerDropdownOptions, setInnerDropdownOptions] = useState([]); // מצב לאפשרויות הקומבו בוקס הפנימי
    const [selectedInnerOption, setSelectedInnerOption] = useState(null); // מצב לערך הנבחר בקומבו בוקס הפנימי
    const [dataLoaded, setDataLoaded] = useState(false); // משתנה מצב חדש
    const user = useSelector(state => state.user);



    useEffect(() => {
        getCars()
            .then(response => {
                setAllCars(response.data)
                setCars(response.data);
                setDataLoaded(true); // סימון שהנתונים נטענו
            })
            .catch(err => {
                console.error(err);
                setDataLoaded(true); // גם במקרה של שגיאה, נסמן שהנתונים נטענו
            });
    }, []);


    useEffect(() => {
        if (dataLoaded && cars.length === 0) {
            swal("!אין רכבים זמינים")
        }
    }, [dataLoaded, cars, navigate]);

    const filterOptions = [
        { label: 'דגם', value: 0 },
        { label: 'סוג הנעה', value: 1 },
        { label: 'סוג רכב', value: 2 },
        { label: 'מספר מקומות', value: 3 },
        { label: 'עיר', value: 4 }
    ];



    // פונקציה לקבלת אפשרויות הקומבו בוקס הפנימי בהתאם לערך הנבחר בקומבו בוקס החיצוני
    const getInnerDropdownOptions = async (selectedFilter) => {
        let options = [];
        try {
            if (selectedFilter === 0) {
                const response = await getModelTypes();
                options = response.data.map(item => ({ label: `${item.company} ${item.model}`, value: item.model }));
            } else if (selectedFilter === 1) {
                const response = await getDriveTypes();
                options = response.data.map(item => ({ label: item.description, value: item.description }));
            } else if (selectedFilter === 2) {
                const response = await getCarTypes();
                options = response.data.map(item => ({ label: item.description, value: item.description }));
            } else if (selectedFilter === 3) {
                const uniqueSeats = [...new Set(allCars.map(car => car.numberOfSeats))];
                options = uniqueSeats.map(seats => ({ label: seats.toString(), value: seats }));
            } else if (selectedFilter === 4) {
                const uniqueCities = [...new Set(allCars.map(car => car.city))];
                options = uniqueCities.map(city => ({ label: city, value: city }));
            }
        } catch (err) {
            console.error(err);
        }
        return options;
    };

    // פונקציה לטיפול בשינוי הערך בקומבו בוקס החיצוני
    const onOuterOptionChange = async (e) => {
        const selectedValue = e.value;
        setSelectedOuterOption(selectedValue);
        const innerOptions = await getInnerDropdownOptions(selectedValue);
        setInnerDropdownOptions(innerOptions);
        setSelectedInnerOption(null); // איפוס הערך הנבחר בקומבו בוקס הפנימי
        getCars(); // הצגת כל הרכבים כאשר אין סינון
    };


    const onInnerOptionChange = async (e) => {
        const selectedValue = e.value;
        setSelectedInnerOption(selectedValue);
        try {
            const response = await getCars(selectedOuterOption, selectedValue);

            setCars(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const clearFilters = () => {
        setSelectedOuterOption(null);
        setSelectedInnerOption(null);
        setCars(allCars); // הצגת כל הרכבים
    };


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
        <>
            <div className='manager'>
             

                {user._id === '679ce255d8400c17a084907f' && (
                    <>
                    
                        <Button className="button" label="סוגי הנעה" icon="pi pi-bolt" onClick={() => navigate('/displayDriveTypes')} />
                        <Button className="button" label="דגמים" icon="pi pi-tag" onClick={() => navigate('/displayModels')} />
                      
                    </>
                )}



                <Dropdown
                    value={selectedOuterOption}
                    options={filterOptions}
                    onChange={onOuterOptionChange} // עדכון הפונקציה המטפלת בשינוי
                    placeholder="סנן לפי"
                    className="filter-dropdown"
                    style={{ marginRight: '10px' }}
                />

                {selectedOuterOption !== null && (
                    <Dropdown
                        value={selectedInnerOption}
                        options={innerDropdownOptions}
                        onChange={onInnerOptionChange} // קריאה לפונקציה onInnerOptionChange
                        placeholder="בחר אפשרות"
                        className="inner-dropdown"
                        style={{ marginRight: '10px' }}
                    />
                )}

                {/* כפתור ניקוי סינון */}
                <Button
                    className="button"
                    label="ניקוי סינון"
                    icon="pi pi-filter-slash"
                    onClick={clearFilters}
                    style={{ marginRight: '10px' }}
                />

                {user._id === '679ce255d8400c17a084907f' && (
                    <>
                        <Button 
                            className="button"
                            icon="pi pi-plus"
                            id="addCarButton"
                            style={{ width: '30px', height: '30px' }}
                            onClick={() => navigate('/addCar')}
                        />
                        <Tooltip target="#addCarButton" content="הוספת רכב" position="top" showDelay={500} hideDelay={500} /> 
                    </>
                )}
            </div>


            <div className="allCards">


                {cars.map((car, index) => (
                    <Card key={index} className="card" style={{ borderColor: car.isAvailable ? '#066858' : 'rgba(221, 26, 26, 0.84)', borderWidth: '3px' }}>
                        <div className="card-body">

                            <div style={{width:'15rem',height:'10rem'}}>
                            <img src={`http://localhost:3001/uploads/${car.image}`} alt={car.modelId.company} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                            </div>
                            <h2>{car.modelId.company}</h2>
                            <h3>{car.modelId.model}</h3>
                            <div className="inline-fields">
                                <span style={{ fontSize: '1.5rem', color: '#066858' }}>
                                    {getDriveTypeIcon(car.driveTypeId.description)}
                                </span>
                                <p dir="rtl"><span dir="ltr">{car.numberOfSeats}</span> מקומות</p>
                                <p>{car.modelId.carTypeId.description}</p>
                            </div>
                            <div className="inline-fields">
                                <p>{car.city}</p>
                                <p>{car.street}</p>
                            </div>
                            <Button className="button" label="לפרטים נוספים והשאלה" icon="pi pi-list" onClick={() => navigate('/carDetails', { state: { car } })} />
                            <div className='icons'>

                                {user._id === '679ce255d8400c17a084907f' && (
                                    <>
                                        <Tooltip target=".pi-trash" content="מחיקת רכב" position="top" showDelay={500} hideDelay={500} />
                                        <i className="pi pi-trash" style={{ fontSize: '1rem', color: '#066858', cursor: 'pointer' }} onClick={() => navigate('/deleteCar', { state: { car } })}></i>
                                        <Tooltip target={`#edit-icon-${index}`} content={car.isAvailable ? "עדכון רכב" : "הרכב תפוס"} position="top" showDelay={500} hideDelay={500} />
                                        <i id={`edit-icon-${index}`} className="pi pi-pencil" style={{ fontSize: '1rem', color: '#066858', cursor: car.isAvailable ? 'pointer' : 'not-allowed' }} onClick={() => car.isAvailable && navigate('/updateCar', { state: { car } })}></i>
                                    </>
                                )}

                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </>
    );
};

