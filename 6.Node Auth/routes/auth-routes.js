const express=require('express');
const router=express.Router();
const {registerUser,loginUser,changePassword}=require('../controllers/authcontroller')
//all routes are realed to authentication and authorization
const authMiddleware=require('../middleware/auth-middleware')
router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/changepassword',authMiddleware,changePassword);




module.exports=router;