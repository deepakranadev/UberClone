import express from 'express'
import {body} from 'express-validator'
import { registerCaptain,loginCaptain, getCaptainProfile, logoutCaptain } from '../controllers/captain.controller.js'
import { authCaptain } from '../middleware/auth.middleware.js'

const captainRouter = express.Router()

captainRouter.post('/register',[
    body('fullName.firstName').isLength({min:3}).withMessage("Firstname should be atleast 3 letters longs"),
    body('email').isEmail().withMessage("E-Mail should be atleast 5 letters long"),
    body('password').isLength({min:3}).withMessage("Password should be atleast 3 letters long"),
    body('vehicle.color').isLength({min:3}).withMessage("Color should be atleast 3 letters long"),
    body('vehicle.plate').isLength({min:5}).withMessage("Plate number should be atleast 3 letters long"),
    body('vehicle.capacity').isInt({min:1}).withMessage("Capacity should be atleast 1"),
    body('vehicle.vehicleType').isIn(['car','bike','auto']).withMessage("Invalid vehicle type")
],registerCaptain)

captainRouter.post('/login',[
    body('email').isEmail().withMessage("E-Mail should be atleast 5 letters long"),
    body('password').isLength({min:3}).withMessage("Password should be atleast 3 letters long"),
],loginCaptain)

captainRouter.get('/profile',authCaptain,getCaptainProfile)

captainRouter.get('/logout',authCaptain,logoutCaptain)

export default captainRouter


