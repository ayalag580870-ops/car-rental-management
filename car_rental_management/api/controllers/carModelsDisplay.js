
import CarModels from "../models/carModels.js";


//צפיה במודלי רכב כולל תאור סוג רכב

export const getModelAndCarTypes = (req, res) => {

    CarModels.find().populate({ path: 'carTypeId', select: 'description' })
        .then(carModelsAndTypes => {
            res.status(200).send(carModelsAndTypes);
        })
        .catch(error => {
            res.status(500).send({ message: 'modelAndCarTypesDisplay faild', error: error.message });
        })
};


//פונקצית הוספת דגם
export const addModel = (req, res) => {

    const { company,model,carTypeId } = req.body

    const newModel = new CarModels(
        {
            company,
            model,
            carTypeId
        })
    newModel.save()
        .then(car => {
            return res.status(201).json({ message: 'Adding model succeeded', car });
        })
        .catch(error => {
            return res.status(500).send({ message: 'adding model faild', error: error.message })
        })
}
