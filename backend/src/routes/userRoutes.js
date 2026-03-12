import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/user.js";

const router = express.Router();

router.get("/profile",authMiddleware, async(req,res)=>{
    const userData = await User.findById(req.user.id).select("-password");
    res.json({ 
        name: userData.name,
        email: userData.email
    });
})

export default router;