const express = require("express")
const cookieParser=require("cookie-parser")
const app = express()

app.use(express.json())//allows to read data in req.body
//require all the routes here
const authRouter = require("./routes/auth.routes")
//and use all the routes here

app.use("/api/auth",authRouter)//agar hume authentication se related koi bhi api access krni hai to hume ye prefix use krna hoga
module.exports = app
//server initiate and instance
//middle ware and routes ko use krna
//server ko start in server.js
