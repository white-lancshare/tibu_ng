const { userModel } = require('../models/userModel')
const otp=require('otp-generator')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const {sendEmail}=require('../utils/email')
const {signUpTemplate}=require('../utils/signUp')

exports.signUp=async(req,res)=>{
try{
    const {firstName,lastName,email,phoneNumber,password}=req.body

    const isUser= await userModel.findOne({email})

if(isUser){
    return res.status(400).json({
        message:'user wit the provided email already exist'
    })
}

const hashedPassword=await bcrypt.hash(password,10)
const generatedOtp=otp.generate(6,{upperCaseAlphabets:true,lowerCaseAlphabets:false,specialChars:false})
const jwtToken= jwt.sign({email},process.env.jwt_secret,{expiresIn:'24h'})
const expiresIn=new Date(Date.now()+10*60*1000)
const fullName=`${firstName} ${lastName}`

const htmlContent=signUpTemplate(fullName,generatedOtp)

const emailContent={
    name:fullName,
    email,
    htmlContent
}

await sendEmail(emailContent)


const data={
    firstName,
    lastName,
    email,
    phoneNumber,
    password:hashedPassword,
    otp:generatedOtp,
    token:jwtToken,
    expiresIn
}

const user=await userModel.create(data)

res.status(201).json({
    message:'user created successfully',
    user
})


}catch(e){
    res.status(500).json({
        message:'there is a server error',
        err:e.message
    })
}
}

exports.logIn=async(req,res)=>{
   try{
    const {email,password}=req.body

    const user=await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:'user with the provided email does not exist'
        })
    }

    if(!user.isEmailVerified){
        return res.status(400).json({
            message:'please verify your email before logging in'
        })
    }

    const isPasswordValid=await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message:'invalid password'
        })
    }

    const jwtToken= jwt.sign({email,id:user._id},process.env.jwt_secret,{expiresIn:'24h'})

    res.status(200).json({
        message:'user logged in successfully',
        token:jwtToken
    })


   }catch(e){
    res.status(500).json({
        message:'there is a server error',
        err:e.message
    })
   } 
}

exports.updateProfile=async(req,res)=>{
try{
 const {firstName,lastName,state,about,phoneNumber,city}=req.body
 const {email,id}=req.user

const user=await userModel.findOne({email})

if(!user){
    return res.status(400).json({
        message:'user with the provided email does not exist'
    })
}

const updatedUser=await userModel.findByIdAndUpdate(id,{
    firstName,
    lastName,
    state,
    about,
    phoneNumber,
    city
},{new:true})

res.status(200).json({
    message:'profile updated successfully',
    user:updatedUser
})

}catch(e){
    res.status(500).json({
        message:'there is a server error',
        err:e.message
    })
}
}

exports.verifyEmail=async(req,res)=>{
    try{
        const {email,otp}=req.body

        const user=await userModel.findOne({email})
        if(!user){
            return res.status(400).json({
                message:'user with the provided email does not exist'
            })
        }

        if(user.otp!==otp){
            return res.status(400).json({
                message:'invalid otp'
            })
        }
const date=new Date(Date.now())

if(date>user.expiresIn){
    return res.status(400).json({
        message:'otp has expired'
    })
}
user.isEmailVerified=true
await user.save()

res.status(200).json({
    message:'email verified successfully'
})

    }catch(e){
        res.status(500).json({
            message:'there is a server error',
            err:e.message
        })
    }
}