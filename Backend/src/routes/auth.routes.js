//authentication related saare api hum yahin pe create krenge
//const express = require("express")
//create roter

//const authRouter=express.Router()
//OR
const { Router } = require("express")
const authController=require("../controllers/auth.controller")
const authRouter = Router()
const authMiddleware=require("../middlewares/auth.middleware")
/**
 * @route POST/api/auth/register
 * @description register new user
 * @access public
 */
authRouter.post("/register", authController.registerUserController)//auth related controllers in folder named controllers
/**
 * @route POST/api/auth/login
 * @description login user with email and password
 * @access public
 */
authRouter.post("/login", authController.loginUserController)
authRouter.get("/logout", authController.logoutUserController);

authRouter.get("/logout", authController.logoutUserController);

authRouter.get("/get-me", authMiddleware.authUser,authController.getMeController);



module.exports=authRouter