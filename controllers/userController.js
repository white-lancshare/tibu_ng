const { userModel } = require('../models/userModel')
const otp=require('otp-generator')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const {sendEmail}=require('../utils/email')
const {signUpTemplate}=require('../utils/signUp')
const axios=require('axios')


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

exports.resendOtp=async (req,res) => {
try{
    const {email}=req.body
    const generatedOtp=otp.generate(6,{upperCaseAlphabets:true,lowerCaseAlphabets:false,specialChars:false})
    const expiresIn=new Date(Date.now()+10*60*1000)
  
    const user= await userModel.findOne({email})
    if(!user){
        return res.status(404).json({
            message:"this email does not exist"
        })
    }

    user.otp=generatedOtp
    user.expiresIn=expiresIn

    await user.save()

    const htmlContent=signUpTemplate(user.firstName,generatedOtp)

const emailContent={
    name:user.firstName,
    email:user.email,
    htmlContent
}

await sendEmail(emailContent)

res.status(200).json({
    message:"resend email sent successfully"
})




}catch(e){
    res.status(500).json({
        message:'there is a server error',
        error:e.message
    })
}
}

exports.getProfile=async (req,res) => {
try{
const {email,id}=req.user
const user=await userModel.findById(id).select('firstName lastName email phoneNumber state nin about')

if(!user){
    return res.status(404).json({
        message:'user with this email not found'
    })
}

res.status(200).json({
    message:'user found successfully',
    err:user
})




}catch(e){
res.status(500).json({
    message:'there is a server error',
    error:e.message
})

}
}

exports.signOut=async (req,res)=>{
    try{
    const {email,id}=req.user
   const user = await userModel.findById(id)

   if(!user){
    return res.status(404).json({
        message:"user with the provided email not found"
    })
   }
   user.token=''
await user.save()

res.status(200).json({
    message:"user has been signed Out successfully"
})

    }catch(e){
        res.status(500).json({
            message:'there is a server error',
            err:e.message
        })
    }
}

exports.changePassword=async (req,res)=>{
    try{
        const {email,id}=req.user
        const {currentPassword,newPassword,confirmNewPassword}=req.body
      const user= await userModel.findById(id)
 
      if(!user){
        return res.status(404).json({
            message:"user does not exist"
        })
      }

      const isPassword= await bcrypt.compare(user.password,currentPassword)

      if(!isPassword){
        return res.status(400).json({
            message:"current password is not correct"
        })
      }
      if(newPassword != confirmNewPassword){
   return res.status(400).json({
    message:"please new password should match"
   })
      }

      const hashedPassword= await bcrypt.hash(newPassword,10)
      user.password=hashedPassword
      await user.save()

      res.status(200).json({
        message:"password updated successfully"
      })

    }catch(e){
        res.status(500).json({
            message:"there is a server error ",
            error:e.message
        })
    }
}

exports.verifyNin=async(req,res)=>{
    try{
        const {email,id}=req.user
        const user=await userModel.findById(id)
        const {nin}=req.body

        if(!user){
            return res.status(404).json({
                message:'user with the provided email does not exist'
            })
        }

        const verify={
            id:nin,
            verification_consent:true
        }

        const response=await axios.post('https://api.korapay.com/merchant/api/v1/identities/ng/nin', verify,{
            headers:{
                'Authorization': `Bearer ${process.env.KORA_SECRET}`,
                'Content-Type': 'application/json'
            }
        })

     if(response.data.status===false){
        return res.status(400).json({
            message:'invalid nin'
        })
     }

        console.log(response.data.data)

        res.status(200).json({
            message:'nin verified successfully',
            data:response.data.data
        })

    }catch(e){
        res.status(500).json({
            message:'there is a server error'
        })
    }
}

exports.deleteUser=async (req,res) => {
try{
    const {email,id}=req.user
const user=await userModel.findById(id)
if(!user){
    return res.status(404).json({
        message:"user with this email not found"
    })
}

user.accountStatus='deleted'
await user.save()

res.status(200).json({
    message:'user have been deleted successfully'
})


}catch(e){
res.status(500).json({
    message:"there is a server error",
    error:e.message
})
}
    
}
