

import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import 'primeicons/primeicons.css'; // ייבוא אייקונים של PrimeIcons
import '../Style/nav-style.css';
import { useState } from 'react';
import { useSelector } from 'react-redux';

export const Nav = () => {
    

    const user = useSelector(state => state.user);


    return (
        <>
            <div className="nav-container">

            <div className="nav-logo">
                    <img src="http://localhost:3000/navlogo.png" alt="Logo" />
            </div>


                <div className="sign-in">
                    <Link to="/signIn">
                        <i className="pi pi-sign-in"></i>
                    </Link>
                </div>

                <div className="nav-items">
                    <NavLink to='home' className="nav-item">
                        <i className="pi pi-home"></i> Home
                    </NavLink>
                    <NavLink to='cars' className="nav-item">
                        <i className="pi pi-car"></i> Cars
                    </NavLink>
                    <NavLink to='displayBorrow' className="nav-item">
                        <i className="pi pi-list"></i> DisplayBorrow
                    </NavLink>
                </div>

                <div className="user-info">
                    <i className="pi pi-user"></i>
                    <span className="user-name">{user.userName}</span>
                </div>
            </div>
        </>
    );
};