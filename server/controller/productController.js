const Product = require("../models/Product")
const ShoppingCart = require("../models/ShoppingCart")

const getAllProducts = async (req, res) => {
    const products = await Product.find().lean()
    if (!products?.length)
        return res.status(400).json({ message: 'No products found' })
    res.json(products)
}

const getProductById = async (req, res) => {
    const { id } = req.params
    const product = await Product.findById(id).lean()
    if (!product) {
        return res.status(400).json({ message: 'No products found' })
    }
    res.json(product)
}

const createProduct = async (req, res) => {
    const { name, description, category, price, picture } = req.body
    if (!name || !description || !category || !price)
        return res.status(400).json({ message: "fields are required!" })
    const product = await Product.create({ name, description, category, price, picture })
    if (product)
        return res.status(201).json(product)
    res.status(400).json({ message: 'Invalid product' })
}

const deleteProduct = async (req, res) => {
    const { id } = req.params
    const product = await Product.findById(id)
    if (!product)
        return res.status(400).json({ message: 'product not found' })
    const fromCart = await ShoppingCart.deleteMany({productId:id})
    const result = await product.deleteOne()
    res.send("deleted!")
}

const updateProduct = async (req, res) => {
    const { _id, name, description, category, price, picture } = req.body
    if (!_id)
        return res.status(400).json({ message: "fields are required" })
    const product = await Product.findById(_id)
    if (!product)
        return res.status(400).json({ message: "product not find" })
    product.name = name
    product.description = description
    product.category = category
    product.price = price
    product.picture = picture
    await product.save()
    res.json(product)
}

const deleteProducts=async(req,res)=>{
    const {idArr}=req.body
    if(!idArr)
        return res.status(400).json({ message: "products not find" })
        idArr.forEach(async(prod) => {
        const toDelete = await Product.findById(prod)
        const deletedFromCart = await ShoppingCart.deleteMany({productId:prod})
        if (!toDelete)
            return res.status(404).send("Not found")
        await toDelete.deleteOne()
    })
    res.send("Deleted successfully")
}



module.exports = { getAllProducts, getProductById, createProduct, deleteProduct, updateProduct, deleteProducts}