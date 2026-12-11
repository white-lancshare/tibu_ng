const express = require('express');
const app=express()
require('dotenv').config()
const userRouter=require('./routes/userRouter')

app.use(express.json())
app.use(userRouter)
const {connect}=require('./config/database')

connect.then(()=>{
    console.log('database connected successfully')
}).catch((e)=>{
    console.log('failed to connect',e.message)
})


const PORT=process.env.PORT


app.listen(PORT,()=>{
    console.log(`server is running on port:${PORT}`)
})