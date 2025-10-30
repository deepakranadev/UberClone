import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt'

const captainSchema = new mongoose.Schema({

    fullName: {
        firstName:{
            type: String,
            required: true,
            minlength: [3,"First Name should be atleast 3 letters long"]
        },
        lastName:{
            type: String,
            minlength: [3,"Last Name should be atleast 3 letters long"]
        }
    },

    email: {
        type: String,
        required: true,
        umique: true,
        minlength: [5,"E-Mail must be atleast 5 letters long"],
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },

    password: {
        type: String,
        required: true,
        select: false,
    },

    socketId: {
        type: String,
    },

    status: {
        type: String,
        enum: ['active','inactive'],
        default: 'inactive',
    },

    vehicle: {
        color: {
            type: String,
            required: true,
            minlength: [3,"Color Name should be atleast 3 letters long"]
        },
        plate: {
            type: String,
            required: true,
            minlength: [3,"Plate Number should be atleast 3 letters long"]
        },
        capacity: {
            type: Number,
            required: true,
            min: [1,"Capacity must be atleast 1"]
        },
        vehicleType: {
            type: String,
            required: true,
            enum: ['car','auto','bike']
        }
    },

    location: {
        lat: {
            type: Number
        },
        lng: {
            type: Number
        }
    },

})

captainSchema.methods.generateAuthToken = function(){
    return jwt.sign({_id:this._id},process.env.JWT_SECRET,{expiresIn:'24h'});
}

captainSchema.methods.comparePassword = async function(password){
    return bcrypt.compare(password,this.password)
}

captainSchema.statics.hashedPassword = async function(password){
    return bcrypt.hash(password,10)
}

const CaptainModel = mongoose.model("Captain",captainSchema)
export default CaptainModel