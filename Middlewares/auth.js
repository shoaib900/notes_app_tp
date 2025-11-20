const AuthUser = require("../Models/authModels");
const jwt = require("jsonwebtoken");
require('dotenv').config();

const auth = async (req, res, next) => {
    const { authorization } = req.headers;

    if (!authorization) {
        res.status(401).json({ message: "unauthorized user, token not found" })
    }

    const token = authorization.split(" ")[1]

    const { _id } = jwt.verify(token, process.env.SECRET_KEY)

    req.user = await AuthUser.findById(_id).select("_id")

    res.status(200)

    next()
}

module.exports = auth;