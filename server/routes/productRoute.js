const express=require("express")
const router=express.Router()
const ProductController=require("../controller/productController")
const verifyJWT = require("../middleware/verifyJWT")

router.get("/",ProductController.getAllProducts)
router.get("/:id",ProductController.getProductById)
router.post("/",verifyJWT,ProductController.createProduct)
router.delete("/:id",verifyJWT,ProductController.deleteProduct)
router.put("/",verifyJWT,ProductController.updateProduct)
router.delete("/",verifyJWT,ProductController.deleteProducts)

module.exports=router