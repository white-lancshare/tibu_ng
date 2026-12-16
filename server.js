const express = require('express');
const app=express()
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config()
const userRouter=require('./routes/userRouter')
const morgan=require('morgan')


app.use(express.json())
app.use(morgan('dev'))
app.use(userRouter)
const {connect}=require('./config/database')

connect.then(()=>{
    console.log('database connected successfully')
}).catch((e)=>{
    console.log('failed to connect',e)
})


const PORT=process.env.PORT


app.listen(PORT,()=>{
    console.log(`server is running on port:${PORT}`)
})