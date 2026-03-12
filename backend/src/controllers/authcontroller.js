import User from "../models/user.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    try {


        const { name, email, password } = req.body;

        const existUser = await User.findOne({ email });
        if (existUser) {
            return res.status(400).json({ message: "User already exists" });

        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const token = crypto.randomBytes(32).toString("hex");


        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            verificationToken: token
        })
        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        });

    } catch (error) {

        console.log("REGISTER ERROR:", error);

        res.status(500).json({ message: "Internal server error" });
    }
}


export const verifyEmail = async (req, res) => {

  try {

    const { token } = req.params;

    const user = await User.findOne({
      verificationToken: token
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid token"
      });
    }

    user.isVerified = true;
    user.verificationToken = null;

    await user.save();

    res.json({
      message: "Email verified successfully"
    });

  } catch (error) {

    console.log("Email verification error:", error);

    res.status(500).json({
      message: "Server error"
    });

  }

};


export const loginUser = async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }
    if (!user.isVerified) {
        return res.status(400).json({
            message: "please verify your email before login"
        })
    }

    const isPassWordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPassWordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }

    )
    res.json({
        message: "Login successful",
        token: token
    })
}