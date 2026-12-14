const router=require('express').Router()
const {signUp,logIn,verifyEmail,updateProfile}=require('../controllers/userController')
const {verifyToken}=require('../middleware/userAuth')

router.post('/api/auth/signup',signUp)
router.post('/api/auth/login',logIn)
router.post('/api/auth/verifyemail',verifyEmail)
router.put('/api/auth/updateprofile',verifyToken,updateProfile)

module.exports=router