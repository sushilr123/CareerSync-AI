const userModel = require("../models/user.model");
const tokenBlackListModel=require("../models/blacklist.model")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
/**
 * @name registerUserController
 * @description register user
 * @access Public
 */
async function registerUserController(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password)
    return res.status(400).json({ message: "All fields required" });

  try {
    const userExists = await userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (userExists)
      return res.status(400).json({
        message:
          userExists.email === email
            ? "Email already registered"
            : "Username already exists",
      });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });
    const token = jwt.sign(
      { id: newUser._id, username: newUser.username },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );
    res
      .cookie("token", token)
      .json({ message: "User registered successfully", token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

/**
 * @name loginUserController
 * @description login user
 * @access Public
 */
async function loginUserController(req, res) {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "All fields required" });

  try {
    const userexits = await userModel.findOne({ email });
    if (!userexits) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }
    const validpasswrod = await bcrypt.compare(password, userexits.password);
    if (!validpasswrod) {
      return res.status(400).json({
        message: "Invalid creadiatial",
      });
    }
    const token = jwt.sign(
      { id: userexits._id, username: userexits.username },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );
    res.cookie("token", token);
    res.status(200).json({
      message: "user loggedin successfully.",
      user: {
        id: userexits._id,
        username: userexits.username,
        email: userexits.email,
      },
    });
  } catch {
    res.status(500).json({
      message: "something is facing error",
    });
  }
}

/**
 * @name logOutUserController
 * @description user logout their creadential
 * @access Public
 */
async function logOutUserController(req, res) {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token)
      return res.status(400).json({
        message: "No token found",
      });

    await tokenBlackListModel.create({ token });

    res.clearCookie("token");

    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * @name getMeController
 * @description  get the current logged in user details
 * @access Private
 */
async function getMeController(req,res){
  try {
    const user = await userModel.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json({
      message: "User details fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
} 
module.exports = {
  registerUserController,
  loginUserController,
  logOutUserController,
  getMeController,
};
