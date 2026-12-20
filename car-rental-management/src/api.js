

import axios from "axios";

export const signIn = (identity, phone, password) => {
    try {
      return axios.get(`http://localhost:3001/sign/identity/${identity}/phone/${phone}/password/${password}`);
    }
    catch (error) {

        console.log(error);
    }

}

export const signUp = (newUser) => {
    try {
        return axios.post(`http://localhost:3001/sign/`, newUser);
    }
    catch (error) {
        
        console.log(error);
    }

}

export const getCars = (indexCategory, paramForFilter) => {
    try {
        return axios.get(`http://localhost:3001/carsDisplay/allCars?indexCategory=${indexCategory}&paramForFilter=${paramForFilter}`);
    }
    catch (error) {

        console.log(error);
    }

}



export const addCar = (newCar) => {
    try {
        return axios.post(`http://localhost:3001/carsDisplay/addCar`, newCar);
    }
    catch (error) {
        
        console.log(error);
    }

}

export const getDriveTypes = () => {
    try {
      return axios.get(`http://localhost:3001/carsDisplay/driveTypes`);
    }
    catch (error) {

        console.log(error);
    }

}

export const getModelTypes = () => {
    try {
      return axios.get(`http://localhost:3001/carsDisplay/modelTypes`);
    }
    catch (error) {

        console.log(error);
    }

}


export const getCarTypes = () => {
    try {
      return axios.get(`http://localhost:3001/carsDisplay/carTypes`);
    }
    catch (error) {

        console.log(error);
    }

}



export const deleteCar = (_id) => {
    try {
      return axios.delete(`http://localhost:3001/carsDisplay/deleteCar/${_id}`);
    }
    catch (error) {

        console.log(error);
    }

}



export const updatedCar = (detilesForUpdate,_id) => {
    try {
        return axios.patch(`http://localhost:3001/carsDisplay/updateCar/${_id}`, detilesForUpdate);
    }
    catch (error) {
        
        console.log(error);
    }
}


export const getModelAndCarTypes = () => {
    try {
      return axios.get(`http://localhost:3001/carModelsDisplay/modelAndCarTypes`);
    }
    catch (error) {

        console.log(error);
    }

}






export const addModel = (newModel) => {

    try {
      
      return axios.post(`http://localhost:3001/carModelsDisplay/addModel`, newModel);
    }
    catch (error) {

        console.log(error);
    }

}


export const makeBorrow = (token,borrowDetails) => {
    try {
        if (!token) {
            // שגירה הלקוח אינו מחובר
            return false
        }
        let headers = {
            Authorization: `Bearer ${token}`
        }
      return axios.post(`http://localhost:3001/borrowsOrReturnes/b`, borrowDetails,{headers});
    }
    catch (error) {

        console.log(error);
    }

}



const API_BASE_URL = 'http://localhost:3001/borrowsDisplay'; // עדכן את ה-URL בהתאם לשרת שלך

// פונקציה לקבלת השאלות
export const getBorrows = async (token,userId = null) => {
    try {
        if (!token) {
            // שגירה הלקוח אינו מחובר
            return false
        }
        let headers = {
            Authorization: `Bearer ${token}`
        }
        const url = userId ? `${API_BASE_URL}/borrows?userId=${userId} ` : `${API_BASE_URL}/borrows`;
        const response = await axios.get(url,{headers});
        return response.data.borrows;
    } catch (error) {
        console.error("Error geting borrows:", error);
        return [];
    }
};


export const makeReturn = (token,returnDetails) => {
    try {
        if (!token) {
            // שגירה הלקוח אינו מחובר
            return false
        }
        let headers = {
            Authorization: `Bearer ${token}`
        }
      return axios.post(`http://localhost:3001/borrowsOrReturnes/r`, returnDetails,{headers});
    }
    catch (error) {

        console.log(error);
    }
}


