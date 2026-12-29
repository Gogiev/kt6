import { get } from "node:http"
import Coworking from "../models/Coworking.js"

class CoworkingController {
    async CreateCoworking(req, res) {
        try {
            const { name,address,capacity,pricePerHour,images,categoryId,userId } = req.body
            const newSpace = await Coworking.create({
                name,address,capacity,pricePerHour,images,categoryId,userId
            })
            res.status(200).json(newSpace)
        }catch(err){
            res.status(500).json("Ошибка при добавлении коворкинга "  + err)
        }
    }

    async UpdateCoworking(req,res){
        try{
            const {id} = req.params
            const {name,address,capacity,pricePerHour,images,categoryId,userId} = req.body;
            const updateSpace = await Coworking.findByIdAndUpdate(id,{name,address,capacity,pricePerHour,images,categoryId,userId})
       

            if(!updateSpace){
            
                res.status(404).json({message: "Такого коворкинга не существует"})
            }
        
            res.status(200).json(updateSpace)
        }catch(err){
            res.status(500).json("Ошибка при добавлении коворкинга")
        }

      
    }

    async getCoworking(req,res){
        try{
            const getSpace = await Coworking.find()
            res.status(200).json(getSpace)

        }catch(error){
            res.status(500).json("Ошибка при выведения коворкинга")
        }
    }

      async getOneCoworking(req, res) {
        try {
            const { id } = req.params
            const  getOneSpace = await Coworking.findById(id)
            res.status(200).json(getOneSpace)
        } catch (error) {
            res.status(500).json("Ошибка при выведении коворкинга")
        }
    }

    async DeleteBike(req, res) {
        try {
            const { id } = req.params
            const deleteSpace = await Coworking.findByIdAndDelete(id)
            if (!deleteSpace) {
                res.status(404).json({ message: "Такого коворкинга не существует" })
            }
            res.status(200).json(!deleteSpace)
        } catch (err) {
            res.status(500).json("Ошибка при удалении коворкинга")
        }
    }
}

export default new CoworkingController()