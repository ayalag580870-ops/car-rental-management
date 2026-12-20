import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { Outlet, useNavigate, useLocation } from "react-router-dom"
import '../Style/table-style.css';
import { getBorrows } from '../api';
import { useSelector } from 'react-redux';

export const DisplayBorrow = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(state => state.user);

  const [borrows, setBorrows] = useState([]);
  let data = [];

  useEffect(() => {
    if (!user.token) { navigate('/signIn'); return }; // אם אין טוקן, הפונקציה תצא מיד


    const getData = async () => {

     
      try {

        if (user._id === '679ce255d8400c17a084907f') {
          data = await getBorrows(user.token);
        }
        else {
          data = await getBorrows(user.token,user._id,);
        }


        if (data) {
          setBorrows(data);

        } else {
          setBorrows([]);
        }
        console.log(data);
      } catch (error) {
        setBorrows([]);
        console.error(error);
      }
    };

    getData();



  }, [location.state]);

  return (
    <>
    <div>
    <h1 style={{ textAlign: 'center', color: '#066858', margin: '20px 0', fontSize: '2.5rem' }}>תצוגת השאלות</h1>
    </div>
    <div className="tbl-container">
      <DataTable value={borrows} className="custom-table">
        <Column className='col' field="userId.userName" header="שם המשאיל" />
        <Column className='col' field="carId.licensePlateNumber" header="לוחית רישוי" />
        <Column
          className='col'
          field="date"
          header="תאריך השאלה"
          body={(rowData) => `${rowData.borrowDate} ${rowData.borrowHour}`}
        />
        <Column
          className='col'
          field="returnDate"
          header="תאריך החזרה"
          body={(rowData) => rowData.returnDate ? `${rowData.returnDate} ${rowData.returnHour}` : "הרכב עדיין בשימוש"}
        />
        <Column 
          className='col'
          header="האם הוחזרה"
          
          body={(rowData) => (
            rowData.returnDate ? (
          
              <i className="pi pi-check" style={{ color: 'green' }}></i>
            ) : (
              <i className="pi pi-times" style={{ color: 'red' }}></i>
            )
          )}
        />

        <Column
          className='col'
          body={(rowData) => (
            !rowData.returnDate ? (
              <Button   style={{ width: '30px', height: '30px' }}
                className="button"
                icon="pi pi-refresh"
                onClick={() => navigate("returnBorrow", { state: { rowData } })}
                tooltip="החזרת השאלה"
                tooltipOptions={{ position: "top" }}
              />
            ) : null
          )}
        />
      </DataTable>
    </div>
    </>
  );
};

