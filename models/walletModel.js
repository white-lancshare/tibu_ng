const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    currency:{
        type:String,
        default:"NGN"
    },balance:{
      type:Number,
      default:0
    },
    status:{
        type:String,
        enum:['Active','freezed'],
        default:'Active'
    }
},
{
    timestamps:true
}

)


const walletModel= mongoose.model('wallet',walletSchema)

module.exports={
    walletModel
}