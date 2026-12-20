// צפייה בסוגי הנעה ועדכון מחירון

import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import '../Style/table-style.css';
import { getDriveTypes } from '../api.js';
import { useSelector } from 'react-redux';

export const DisplayDriveTypes = () => {
    const user = useSelector(state => state.user);
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const location=useLocation();

    useEffect(() => {

        if (!user.token) { navigate('/signIn'); return }; // אם אין טוקן, הפונקציה תצא מיד

        if (location.state?.deleted || location.state?.updated || location.state?.added) {
            getDriveTypes()
            .then((res) => {
                setData(res.data);
                console.log(res)
            })
            .catch((err) => {
                console.log(err);
            })
        }

        getDriveTypes()
            .then((res) => {
                setData(res.data);
                console.log(res)
            })
            .catch((err) => {
                console.log(err);
            })

        return () => {
        }

    },  [location.state])


    return <>
        <h1 style={{ textAlign: 'center', color: '#066858', margin: '20px 0', fontSize: '2.5rem' }}>סוגי הנעה</h1>
        <div className="tbl-container" >
            <DataTable value={data} className="custom-table">
                <Column className='col' field="description" header="תיאור"></Column>
                <Column className='col' field="pricePerLiter" header="מחיר לליטר"></Column>
                <Column className='col' body={(rowData) => <Button style={{ width: '30px', height: '30px' }} className="button" icon="pi pi-pencil" onClick={() => (navigate("updateDrivePrice", { state: { rowData } }))} tooltip='עדכון מחיר' tooltipOptions={{ position: "top" }} />}></Column>
            </DataTable>
            <Outlet />
        </div>
    </>
}

