const ShoppingCart = require("../models/ShoppingCart")

//get
const getAllShopping = async (req, res) => {
    const { _id } = req.user
    const cart = await ShoppingCart.find({ userId: _id }).populate("productId")
    if (!cart)
        return res.status(401).json({ message: "not found..." })
    res.json(cart)
}

//post
const createShopping = async (req, res) => {
    const { productId, amount } = req.body
    const prodCart = { userId: req.user._id, productId, amount }
    const nawProdCart = await ShoppingCart.create(prodCart)
    if (!nawProdCart)
        return res.status(400).json({ message: 'Invalid product' })
    res.json(nawProdCart)
}


//delete
const deleteShopping = async (req, res) => {
    const { id } = req.params
    const shop = await ShoppingCart.findById(id)
    console.log(shop);
    if (!shop)
        return res.status(400).json({ message: "not found" })
    const deleted = await shop.deleteOne()
    res.send(`product ${shop.name} is deleted!`)
}

//update
const updateShopping = async (req, res) => {
    const { _Id, amountToAdd } = req.body
    // console.log(req.user);
    const shop = await ShoppingCart.find({ userId: req.user._id, productId: _Id })
    // console.log(shop);
    if (!shop)
        return res.status(400).json({ message: "not found" })
    shop[0].amount = shop[0].amount + amountToAdd
    if (shop[0].amount == 0) {
        await shop[0].deleteOne()
        return res.status(200).send("product deleted successfully")
    }
    await shop[0].save()
    res.json(shop)

}

// //update
// const updateShopping=async(req,res)=>{
//     const {_Id,amountUpdate}=req.body
//     // console.log(req.user);
//     const shop = await ShoppingCart.find({userId:req.user._id,productId:_Id})
//     // console.log(shop);
//     if(!shop)
//         return res.status(400).json({message: "not found"})
//     shop[0].amount=amountUpdate
//     await shop[0].save()
//     res.json(shop)

// }


module.exports = { getAllShopping, createShopping, deleteShopping, updateShopping }