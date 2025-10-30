import UserModel from "../models/user.model.js";
import jwt from 'jsonwebtoken';
import blackListModel from "../models/blacklistToken.model.js";
import CaptainModel from "../models/captain.model.js";

export const authUser = async (req,res,next) =>{

    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

    if(!token) return res.status(401).json({message:'Unauthorized'});

    const isBlacklisted = await blackListModel.findOne({token:token})
    if(isBlacklisted) return res.status(404).json({message:"Unauthorized Accesss"})

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await UserModel.findById(decoded._id)
        req.user=user;
        return next()
    } catch (error) {
        return res.status(401).json({message:"Unauthorized"})
    }
} 

export const authCaptain = async (req,res,next) =>{

    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]
    if(!token) return res.status(401).json({message:"Unauthorized Access"});

    const isblacklisted= await blackListModel.findOne({token:token})
    if(isblacklisted) return res.status(401).json({message:"Unauthorized Access"});

    try{

        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const captain = await CaptainModel.findById(decoded._id)

        req.captain =captain;
        return next()

    } catch(error) {
        return res.status(401).json({message:"Unauthorized"})
    }

    

}