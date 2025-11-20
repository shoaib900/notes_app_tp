require("dotenv").config();

const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const AuthUser = require("../Models/authModels")

const Signup = async (req, res) => {
    const { username, email, password } = req.body;
    const user = await AuthUser.findOne({ email })
    if (user) {
        return res.status(409).json({ "message": "this email already exist, login again", success: false })
    }
    const AuthModel = new AuthUser({ username, email, password })
    AuthModel.password = await bcrypt.hash(password, 10);
    await AuthModel.save();
    return res.status(201).json({ message: "you have Signup Successfully... " })
};

const Login = async (req, res) => {
    const { email, password } = req.body;
    const user = await AuthUser.findOne({ email })
    if (!user) {
        return res.status(403).json({ "message": "create a new account", success: false })
    }
    const isPassSame = await bcrypt.compare(password, user.password)
    if (!isPassSame) {
        return res.status(400).json({ "message": "your password is wrong", success: false })
    }

    const jsonwebtoken = jwt.sign({_id:user._id},process.env.SECRET_KEY, {expiresIn:"24h"} )

    res.status(200).json({ "message": "you have loged in Successfully...", success: true,jsonwebtoken,username:user.username })
};

module.exports = { Signup, Login }