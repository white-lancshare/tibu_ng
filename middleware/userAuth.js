const jwt=require('jsonwebtoken')

const verifyToken=(req,res,next)=>{
try{
    const token=req.headers.authorization.split(' ')[1]
    const decoded=jwt.verify(token,process.env.jwt_secret)
    req.user=decoded
    next()
}catch(e){
    res.status(401).json({
        message:'invalid or expired token'
    })
}
}
module.exports={verifyToken}