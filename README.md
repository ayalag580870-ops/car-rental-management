# Car Rental Management

A full-stack car rental management web application built with React, Node.js, Express and MongoDB.
The user interface is in Hebrew.

## Project Status

This project was developed as part of my academic studies and is presented as an example of my full-stack development skills at that time.

The project is no longer actively maintained and is intended for educational and portfolio purposes only.

## Overview

Registered users can browse available cars, filter them, rent a car and return it.
On return, the price is calculated from the rental duration and the change in the fuel level.
An administrator user can manage the car fleet, car models and fuel prices.

## Features

**Users**
- Sign up and sign in (JWT, valid for 1 hour, required for rental operations)
- Browse available cars and filter by model, drive type, car type, number of seats or city
- View car details
- Rent a car (the car becomes unavailable)
- Return a car: price calculation by rental hours and fuel difference, payment with the saved card or another card
- View personal rental history

**Administrator**
- Add a car, including image upload
- Update car details and image
- Delete a car (only when it is available)
- View car models and add new models
- View drive types and update the price per liter
- View all rentals

## Technologies

**Backend:** Node.js, Express 4, Mongoose 8, JSON Web Token, Multer (image upload), CORS, dotenv, nodemon

**Frontend:** React 19 (Create React App), React Router 7, Redux Toolkit, Axios, PrimeReact, PrimeIcons, SweetAlert / SweetAlert2, lucide-react

**Database:** MongoDB (MongoDB Atlas)

## Architecture

- **Backend** – REST API with Express. Code is organized into `models` (Mongoose schemas), `controllers` (logic), `routers` (routes) and `middelwares.js` (JWT check, upload handling, delete validation). Car images are stored in the `uploads` folder and served statically at `/uploads`.
- **Frontend** – React single-page application. API calls are centralized in `src/api.js`, the signed-in user and token are kept in a Redux store, and pages are defined in `src/Component/Routing.jsx`.

## Project Structure

```
Node_React_Project/
├── car_rental_management/        # Backend (Node.js + Express)
│   ├── api/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routers/
│   │   └── middelwares.js
│   ├── uploads/                  # Car images
│   ├── app.js                    # Server entry point
│   ├── .env.example
│   └── package.json
└── car-rental-management/        # Frontend (React)
    ├── public/
    ├── src/
    │   ├── Component/            # Pages and components
    │   ├── Redux/                # Store and user slice
    │   ├── Style/
    │   └── api.js                # API calls
    └── package.json
```

## Database Collections

| Collection   | Description                             | References                |
|--------------|-----------------------------------------|---------------------------|
| `usertypes`  | User roles (admin / user)               | –                         |
| `users`      | Registered users                        | `usertypes`, `borrows`    |
| `cartypes`   | Car categories                          | –                         |
| `drivetypes` | Fuel / drive types and price per liter  | –                         |
| `carmodels`  | Manufacturer and model                  | `cartypes`                |
| `cars`       | Cars available for rent                 | `carmodels`, `drivetypes` |
| `borrows`    | Rentals                                 | `users`, `cars`           |
| `returns`    | Returns and payments                    | `borrows`                 |

## Prerequisites

- Node.js and npm
- A MongoDB database (MongoDB Atlas or local MongoDB)

## Installation

```bash
git clone <repository-url>
cd Node_React_Project

cd car_rental_management
npm install

cd ../car-rental-management
npm install
```

## Environment Configuration

In `car_rental_management`, copy `.env.example` to `.env` and fill in your own values:

- `URI` – your MongoDB connection string
- `SECRET` – a long random string used to sign JWT tokens

## Database Setup

This repository does not include database data or initialization scripts.
To run the application independently, you need to configure your own MongoDB database and populate the required collections with test data.

Required initial data:

- `usertypes` – a regular user type with `_id` **`67939fb90a80878045becee8`** (new users are assigned this ID at sign-up, see `api/controllers/sign.js`), and an admin type.
- `users` – an administrator user with `_id` **`679ce255d8400c17a084907f`**. The frontend identifies the administrator by this ID (`Cars.jsx`, `DisplayBorrow.jsx`).
- `cartypes`, `drivetypes`, `carmodels` – lookup data.
- `cars` – each car references a model and a drive type. The `image` field contains a file name from the `uploads` folder, for example `/1.png`.

`borrows` and `returns` are created by the application and can start empty.
Use test data only. Do not use real personal or payment details.

## Running the Application

Backend (runs on **http://localhost:3001**):

```bash
cd car_rental_management
npm start
```

Frontend (runs on **http://localhost:3000**):

```bash
cd car-rental-management
npm start
```

The frontend uses fixed `localhost` addresses, so both parts must run locally on these ports.

## Known Limitations

This is an educational project and is not production-ready. Known limitations include:

- Passwords are stored in plain text, and sign-in sends credentials in the URL.
- Payment fields are stored as plain text (test data only).
- The administrator is identified by a fixed user ID on the client side, and some administrative endpoints are not protected on the server.
- API addresses are hard-coded to `localhost`.
- The signed-in state is kept in memory, so refreshing the page signs the user out.
- There are no automated tests.
