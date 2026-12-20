


import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { useNavigate } from 'react-router-dom';
import '../Style/table-style.css';
import { getModelAndCarTypes } from '../api.js';
import { useSelector } from 'react-redux';


export const DisplayModels = () => {
    const user = useSelector(state => state.user);
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [filters, setFilters] = useState({
        global: { value: null, matchMode: 'equals' },
        company: { value: null, matchMode: 'equals' },
        'carTypeId.description': { value: null, matchMode: 'equals' }
    });

    useEffect(() => {
        if (!user.token) { navigate('/signIn'); return }; // אם אין טוקן, הפונקציה תצא מיד
        getModelAndCarTypes()
            .then((res) => {
                setData(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    // פונקציה לעדכון הסינון
    const onFilterChange = (e, field) => {
        const value = e.target.value;
        setFilters((prevFilters) => ({
            ...prevFilters,
            [field]: { ...prevFilters[field], value }
        }));
    };

    // פונקציה לניקוי הסינון
    const clearFilters = () => {
        setFilters({
            global: { value: null, matchMode: 'contains' },
            company: { value: null, matchMode: 'contains' },
            'carTypeId.description': { value: null, matchMode: 'contains' }
        });
    };

    return (
        <>
            <div className="header-section">
                <h1 style={{ textAlign: 'center', color: '#066858', fontSize: '2.5rem' }}>דגמי רכב</h1>
                <Button
                    className="button"
                    style={{ width: '30px', height: '30px' ,marginRight:'130px' }}
                    icon="pi pi-plus"
                    onClick={() => navigate('addModel')}
                    tooltip="הוספת דגם"
                    tooltipOptions={{ position: 'top' }}
                />
            </div>
            {/* אזור הסינון */}
            {/* <div className='filter-section'> */}
                {/* <span className="p-float-label" >
                    <InputText style={{ width: '150px' }}
                        id="company-filter"
                        value={filters.company.value || ''}
                        onChange={(e) => onFilterChange(e, 'company')}
                    />
                    <label htmlFor="company-filter">סינון לפי חברה</label>
                </span> */}

                {/* כפתור ניקוי סינון */}
                {/* <Button
                    label="ניקוי סינון"
                    className="p-button-secondary"
                    onClick={clearFilters}
                /> */}

                {/* <span className="p-float-label" >
                    <InputText style={{ width: '150px' }}
                        id="carType-filter"
                        value={filters['carTypeId.description'].value || ''}
                        onChange={(e) => onFilterChange(e, 'carTypeId.description')}
                    />
                    <label htmlFor="carType-filter">סינון לפי סוג רכב</label>
                </span> */}

            {/* </div> */}
            <div className="tbl-container">
                <DataTable
                    className="custom-table"
                    value={data}
                    filters={filters}
                    filterDisplay="row"
                >
                    <Column field="carTypeId.description" header="סוג רכב" filter filterPlaceholder="סינון לפי סוג רכב" />
                    <Column field="model" header="דגם" />
                    <Column field="company" header="חברה" filter filterPlaceholder="סינון לפי חברה" />
                </DataTable>
            </div>
        </>
    );
};


