const mongoose = require('mongoose');

const transactionSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        required: true
    },walletId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Wallets',
        required: true
    },
    amount: {
        type: Number,
        required: true
    },currency: {
        type: String,
        default: 'NGN'
    },
    description: {
        type: String,
        default:'TOP UP'
    },
    reference: {
        type: String,
        required: true  
    },status:{
        type:String,
        Enum:['pending','sucessful','failed'],
        default:'pending'
    }
},{
    timestamps: true
});

exports.transactionModel = mongoose.model('Transaction', transactionSchema);