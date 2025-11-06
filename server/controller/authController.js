const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

//login
const login = async (req, res) => {
    const { username, password } = req.body
    if (!username || !password)
        return res.status(400).json({ message: "All fields are required" })
    const foundUser = await User.findOne({ username }).lean()
    if (!foundUser || !foundUser.active)
        return res.status(401).json({ message: "Unauthorized" })
    const math = await bcrypt.compare(password, foundUser.password)
    if (!math)
        return res.status(401).json({ message: "Unauthorized" })
    // res.send("logged in...")
    const userInfo = { _id: foundUser._id, name: foundUser.name, role: foundUser.role, username: foundUser.username, email: foundUser.email }
    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)
    res.json({ accessToken: accessToken })
}


//register
const register = async (req, res) => {
    console.log("enter");
    const { username, password, name, email, phone} = req.body
    if (!username || !password || !name)
        return res.status(400).json({ message: "All fields are required" })
    const duplicate = await User.findOne({ username }).lean()
    if (duplicate)
        return res.status(409).json({ message: "Duplicate username" })
    const hashPwd = await bcrypt.hash(password, 10)
    const userObject = { username, password: hashPwd, name, email, phone}
    const user = await User.create(userObject)
    if (user)
        return res.status(201).json(user)
    res.status(400).json({ message: "Invalid user received!" })
}

module.exports = { login, register }