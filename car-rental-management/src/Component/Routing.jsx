import { Route, Routes } from "react-router"
import { Home } from "./Home"
import { SignIn } from "./SignIn"
import { SignUp } from "./SignUp"
import { Car } from "./Cars"
import { AddCar } from "./AddCar"
import { DeleteCar } from "./DeleteCar"
import { UpdateCar } from "./UpdateCar"
import { CarDetails } from "./CarDetails"
import { DisplayDriveTypes } from "./DisplayDriveTypes"
import { DisplayModels } from "./DisplayModels"
import { AddModel } from "./AddModel"
import { DisplayBorrow } from "./DisplayBorrow"
import { MakeBorrow } from "./MakeBorrow"
import { UpdateDrivePrice } from "./UpdateDrivePrice"
import { Return } from "./Return"



export const Routing = () => {

    return <>
        {/* האם צריך להשתמש באופנים נוספים עבור ראוטינג? */}
        <Routes>
            <Route path='' element={<Home></Home>}></Route>
            <Route path='home' element={<Home></Home>}></Route>
            <Route path='signIn' element={<SignIn></SignIn>}></Route>
            <Route path='signUp' element={<SignUp></SignUp>}></Route>
            <Route path='cars' element={<Car></Car>}></Route>
            <Route path='addCar' element={<AddCar></AddCar>}></Route>
            <Route path='displayDriveTypes' element={<DisplayDriveTypes></DisplayDriveTypes>}></Route>
            <Route path='displayModels' element={<DisplayModels></DisplayModels>}></Route>
            <Route path='displayModels/addModel' element={<AddModel></AddModel>}></Route>
            <Route path='deleteCar' element={<DeleteCar></DeleteCar>}></Route>
            <Route path='updateCar' element={<UpdateCar></UpdateCar>}></Route>
            <Route path='carDetails' element={<CarDetails></CarDetails>}></Route>

            <Route path='displayDriveTypes' element={<DisplayDriveTypes />}>
            <Route path='updateDrivePrice' element={<UpdateDrivePrice />} />
            </Route>
            
            <Route path='makeBorrow' element={<MakeBorrow></MakeBorrow>}></Route>
            <Route path='/displayBorrow/returnBorrow' element={<Return></Return>}></Route>
            <Route path='displayBorrow' element={<DisplayBorrow></DisplayBorrow>}></Route>
            <Route path='*' element={<Home></Home>}></Route>
        </Routes>
    </>

 

} 