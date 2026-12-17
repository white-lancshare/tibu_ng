const router=require('express').Router()
const {addFunds,paymentWebhook,getAllTransactions}=require('../controllers/transactionController')
const {verifyToken}=require('../middleware/userAuth')

router.post('/api/auth/addFund',verifyToken,addFunds)
router.post('/api/auth/verifyPayment',paymentWebhook)
router.get('/api/auth/allPayment',verifyToken,getAllTransactions)

module.exports=router