const router=require('express').Router()
const {signUp,logIn,verifyEmail,updateProfile,getProfile,resendOtp,signOut,changePassword,verifyNin,deleteUser} = require('../controllers/userController')
const {verifyToken}=require('../middleware/userAuth')
const {
  signUpValidation,
  logInValidation,
  updateProfileValidation,
  verifyEmailValidation,
  resendOtpValidation,
  changePasswordValidation,
  verifyNinValidation,
} = require("../middleware/userValidation");


router.post('/api/auth/signup',signUpValidation,signUp)
router.post('/api/auth/login',logInValidation,logIn)
router.post('/api/auth/verifyemail',verifyEmailValidation,verifyEmail)
router.put('/api/auth/updateprofile',verifyToken,updateProfileValidation,updateProfile)
router.get('/api/auth/getProfile',verifyToken,getProfile)

router.post('/api/auth/resendOtp',resendOtpValidation,resendOtp)
router.post('/api/auth/signout',verifyToken,signOut)
router.post('/api/auth/changePassword',verifyToken,changePasswordValidation,changePassword)
router.post('/api/auth/verifyNin',verifyNinValidation,verifyNin) 
router.delete('/api/auth/deleteUser',verifyToken,deleteUser)



module.exports=router