const express = require('express')
const authcontroller = require("../controllers/auth.controller")

const authMiddleware=require("../middlewares/auth.middleware")
const authRouter =express.Router();

/**
 * @route post /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register",authcontroller.registerUserController);

/**
 * @route post /api/auth/login
 * @description login with email and password
 * @acces Public
 */
authRouter.post("/login",authcontroller.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access Public
 */
authRouter.get("/logout",authcontroller.logOutUserController)

/**
 * @route GET /api/auth/get-message
 * @description get the current logged in user details
 * @access Private 
 */
authRouter.get("/get-me",authMiddleware.authUser ,authcontroller.getMeController)
module.exports=authRouter;