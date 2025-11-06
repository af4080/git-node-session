const mongoose = require("mongoose")
const ShoppingCartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.ObjectId,
        ref: "User"
    },
    productId: {
        type: mongoose.ObjectId,
        ref: "Product"
    },
    amount: {
        type: Number,
        min: 1,
        max:100
    }
}, {
    timestamps: true
})
module.exports = mongoose.model("SoppingCart", ShoppingCartSchema)