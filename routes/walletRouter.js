const router=require('express').Router()
const {getWallet}=require('../controllers/walletController')
const {verifyToken}=require('../middleware/userAuth')

router.get('/api/auth/getwallet',verifyToken,getWallet)

module.exports=router