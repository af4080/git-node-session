require("dotenv").config()
const express=require("express")
const cors = require("cors")

const corsOptions = require("./config/corsOptions")
const connectDB=require("./config/dbConn")
const { default: mongoose } = require("mongoose")

const PORT=process.env.PORT || 1111
const app=express()
connectDB()
app.use(cors(corsOptions))
app.use(express.json())
app.use("/api/product", require("./routes/productRoute"))
app.use("/api/auth",require("./routes/authRoutes"))
app.use("/api/shoppingcart",require("./routes/shoppingRoute"))

app.use(express.static("public"))

app.get("/",(req,res)=>{
    res.send("aaa")
})

mongoose.connection.once("open",()=>{
    console.log('Connected to MongoDB')
    app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`)
})
})

mongoose.connection.on("error",err=>{
    console.log(err)
})

