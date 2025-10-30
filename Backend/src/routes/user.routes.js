import express from 'express'
import { registerUser , loginUser, getUserProfile ,logoutUser} from '../controllers/user.controller.js'
import {body} from 'express-validator'
import {authUser} from '../middleware/auth.middleware.js'

const userRouter = express.Router()

userRouter.post("/register",[
    body('email').isEmail().withMessage("Invalid E-mail"),
    body('fullName.firstName').isLength({min:3}).withMessage("First Name must be atleast 3 characters long"),
    body('password').isLength({min:3}).withMessage("Password must be atleast 3 characters long")
],registerUser)

userRouter.post("/login",[
    body('email').isEmail().withMessage("Invalid E-mail"),
    body('password').isLength({min:3}).withMessage("Password must be atleast 3 characters long")
],loginUser)

userRouter.get("/profile",authUser,getUserProfile)
userRouter.get("/logout",authUser,logoutUser)

export default userRouter