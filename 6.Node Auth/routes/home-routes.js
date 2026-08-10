const express=require('express');
const router=express.Router();
const authMiddleware=require('../middleware/auth-middleware')
router.get('/landingpage',authMiddleware,(req,res)=>{
    const {username,userId,role}=req.userInfo
    res.json({
        message:'Welcome to the Home Page',
        user:{
            _id:userId,
            username:username,
            role:role
        }
    })
});

module.exports=router;