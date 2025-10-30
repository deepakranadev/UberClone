import CaptainModel from "../models/captain.model.js";
import { validationResult } from "express-validator";
import createCaptain from "../services/captain.service.js";
import blackListModel from "../models/blacklistToken.model.js";

export const registerCaptain = async (req,res,next)=>{

    const errors =  validationResult(req);
    if(!errors.isEmpty) return res.status(400).json({errors:errors.array()});

    const{fullName,password,email,vehicle} = req.body;

    const captainAlreadyExists = await CaptainModel.findOne({email});
    if(captainAlreadyExists) return res.status(400).json({message:"Captain already exists"})

    const hashedPassword = await CaptainModel.hashedPassword(password)


    const captain = await createCaptain({
        firstName: fullName.firstName,
        lastName: fullName.lastName,
        email,
        password: hashedPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType
    })

    const token = captain.generateAuthToken()

    res.status(201).json({ token, captain });


}

export const loginCaptain = async (req,res,next) =>{

    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({errors:errors.array()});

    const{email,password} = req.body

    const captain = await CaptainModel.findOne({email}).select('+password')
    if(!captain) return res.status(401).json({message:"Invalid credentials"});

    const checkPass = await captain.comparePassword(password)
    if(!checkPass) return res.status(401).json({message:"Invalid credentials"});

    const token = await captain.generateAuthToken();
    res.cookie('token',token)

    res.status(200).json({token,captain})

}

export const getCaptainProfile = async (req,res,next)=>{
    res.status(201).json(req.captain)
}

export const logoutCaptain = async (req,res,next) =>{

    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

    await blackListModel.create({token})

    res.clearCookie('token');

    res.status(201).json({message:"Logged Out Succesfuly"})


}