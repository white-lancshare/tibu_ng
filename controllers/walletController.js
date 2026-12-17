const {walletModel}=require('../models/walletModel')
const {userModel}=require('../models/userModel')

exports.getWallet=async(req,res)=>{
    try{
   const {id}=req.user
   const user= await userModel.findById(id)

   if(!user){
    return res.status(404).json({
        message:"user does not exist"
    })
   }

   let wallet= await walletModel.findOne({userId:user._id})

   if(!wallet){

   wallet= await walletModel.create({
    userId:user._id,
    balance:0,
    status:"Active"
   })

   }

   user.walletId=wallet._id
   await user.save()

   res.status(200).json({
    message:"request successful",
    data:wallet
   })

    }catch(e){
        res.status(500).json({
            message:"failed to get wallet",
            err:e.message
        })

    }
}