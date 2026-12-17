const router=require('express').Router()
const {signUp,logIn,verifyEmail,updateProfile,getProfile,resendOtp,signOut,changePassword,verifyNin,deleteUser} = require('../controllers/userController')
const {verifyToken}=require('../middleware/userAuth')

router.post('/api/auth/signup',signUp)
router.post('/api/auth/login',logIn)
router.post('/api/auth/verifyemail',verifyEmail)
router.put('/api/auth/updateprofile',verifyToken,updateProfile)
router.get('/api/auth/getProfile',verifyToken,getProfile)

router.post('/api/auth/resendOtp',resendOtp)
router.post('/api/auth/signout',verifyToken,signOut)
router.post('/api/auth/changePassword',verifyToken,changePassword)
router.post('/api/auth/verifyNin',verifyToken,verifyNin) 
router.delete('/api/auth/deleteUser',verifyToken,deleteUser)



module.exports=router