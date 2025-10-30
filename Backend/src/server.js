import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import connect from './config/db.js'
import userRouter from './routes/user.routes.js'
import captainRouter from './routes/captain.routes.js'
import MapRouter from './routes/maps.routes.js'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors({
  origin: "http://localhost:5173",  // your Vite frontend
  credentials: true
}));

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use('/user',userRouter)
app.use('/captain',captainRouter)
app.use('/maps',MapRouter)


connect().then(()=>{
    app.listen(PORT,()=>{
    console.log("Server Started on PORT No : ",PORT)
})
})



    