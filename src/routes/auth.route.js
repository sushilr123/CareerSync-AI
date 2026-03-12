const express = require('express')
const authcontroller = require("../controllers/auth.controller")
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

module.exports=authRouter;