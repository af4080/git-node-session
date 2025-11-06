const express=require("express")
const router=express.Router()
const shoppingController=require("../controller/shoppingController")
const verifyJWT = require("../middleware/verifyJWT")

//get
router.get("/",verifyJWT,shoppingController.getAllShopping)
// router.get("/:id",shoppingController.getShoppingById)
router.post("/",verifyJWT,shoppingController.createShopping)
router.delete("/:id",verifyJWT,shoppingController.deleteShopping)
router.put("/",verifyJWT,shoppingController.updateShopping)

module.exports=router