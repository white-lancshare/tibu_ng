const {walletModel}=require('../models/walletModel')
const {userModel}=require('../models/userModel')
const {transactionModel}=require('../models/transactionModel')
const otp=require('otp-generator')
const axios=require('axios')


exports.addFunds=async(req,res)=>{
    try{
    const {id}=req.user
    const {amount}=req.body
    const user= await userModel.findById(id)
    const wallet= await walletModel.findOne({userId:user._id})
    const generate=otp.generate(8,{lowerCaseAlphabets:false,specialChars:false})

    if(!user){
        return res.status(404).json({
            message:"user does not exist"
        })
    }

    if(!wallet){
        return res.status(404).json({
            message:"wallet does not exist"
        })
    }

    const paymentData={
        amount:Number(amount),
        currency:"NGN",
        reference:generate,
        customer:{
            email:user.email,
            name:user.firstName
        },
        redirect_url:"https://www.google.com",
        notification_url:"https://tibu-ng-3.onrender.com/api/auth/verifyPayment"
    }

    const response= await axios.post('https://api.korapay.com/merchant/api/v1/charges/initialize',
        paymentData,
        {
            headers:{
                Authorization :`Bearer ${process.env.KORA_SECRET}`
            }
        }
    )

console.log(response.data.data)

const transaction = await transactionModel.create({
    userId:id,
    walletId:wallet._id,
    amount,
    reference:generate
})

       res.status(201).json({
            message: 'Payment Initialized',
            data: {
                reference: response.data.data.reference,
                checkout_url: response.data.data.checkout_url
            }
        })



    }catch(e){
        res.status(500).json({
            message:"failed to add funds",
            err:e
        }) 
    }
}

exports.paymentWebhook=async(req,res)=>{
    try{
         const { event, data } = req.body;

        const transaction= await transactionModel.findOne({ reference: data.reference })
        const wallet= await walletModel.findById(transaction.walletId)
         
        if (event === 'charge.success') {
            wallet.balance += transaction.amount;
            await wallet.save();
            transaction.status = 'success';
            await transaction.save();
        }

        if (event === 'charge.failed') {
            transaction.status = 'failed';
            await transaction.save();
        }

    }catch(e){
        res.status(500).json({
            message:"failed to process webhook",
            err:e.message
        }) 
    }
}

exports.getAllTransactions=async(req,res)=>{
    try{
        const {id,email}=req.user
        const user=await userModel.findById(id)
      if(!user){
        return res.status(404).json({
            message:"user does not exist"
        })
      }

      const payment= await transactionModel.find({ walletId: user.walletId }).sort({ createdAt: -1 });
          res.status(200).json({
            message:"all payments retrived successfully",
            data:payment
          })
    }catch(e){
        res.status(500).json({
            message:"failed to get all transactions",
            err:e.message
        }) 
    }
}

