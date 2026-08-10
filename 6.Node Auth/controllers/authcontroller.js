//register controller
const User = require("../models/user"); //getting the user schema form models
const bcrypt = require("bcryptjs"); //this is for encrpting password npm i bcryptjs
const jwt=require('jsonwebtoken');   // to create a webtoken once after login.
const user = require("../models/user");
const registerUser = async (req, res) => {
  try {
    console.log(req.body);
    //extract user info from req.bdoy
    const { username, email, password, role } = req.body;

    //if the username already exists in our database.
    const checkExistingUser = await User.findOne({
      $or: [{ username }, { email }], //  $or  atleast one condition match   eg select *from user where username=? OR email=?
    });
    if (checkExistingUser) {
      return res.status(400).json({
        success: false,
        message:
          "User is already exists with same username or email.Please enter with different username or password",
      });
    }

    //hash user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //create new user and save in database
    const newlyCreatedUser = await User.create({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
    });
    // await newlyCreatedUser.save();   //instaed of save ur can use create also as above line

    if (newlyCreatedUser) {
      res.status(200).json({
        success: true,
        message: "User registered successfully",
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Unable to register user.Please try again",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "something went wrong.Please try again",
    });
  }
};

//login controller

const loginUser = async (req,res) => {
  try {
    const { username, password } = req.body;

    //find if the current user is exists in db or not
    const checkUserName = await User.findOne({ username });
    if (!checkUserName) {
      return res.status(400).json({
        success: false,
        message: "User doesn't exists!",
      });
    }

    //if the password is correct or not
    const checkPassword=await bcrypt.compare(password,checkUserName.password)
    if(!checkPassword){
        return res.status(400).json({
        success: false,
        message: "Invalid Credentials!"
      });
    }
   //bearer token   this token contains the usrename and password of the current logined user  that we going to store in a token.
   //install webtoken: npm i jsonwebtoken
  const accessToken=jwt.sign({       //here we create token with all this values
    userId:checkUserName._id,
    username:checkUserName.username,
    role:checkUserName.role

  },process.env.JWT_SECRET_KEY,{
    expiresIn:'15m'
  })
  res.status(200).json(
    {
        success:true,
        message:'Logged in successful',
        accessToken


    }
  )


  } catch (error) {
    res.status(500).json({
      success: false,
      message: "something went wrong.Please try again",
    });
  }
};

const changePassword=async(req,res)=>{
  try{
   const userId=req.userInfo.userId;

   //extract old and new password
   const {oldPassword,newPassword}=req.body;

   //find the current logined user
   const user=await User.findById(userId);

   if(!user){
      return res.status(400).json({
        success:false,
        message:'User Not Found'
      })
   }


   //check if the old password is correct
   const isPasswordMatch=await bcrypt.compare(oldPassword,user.password)

   if(!isPasswordMatch){
    return res.status(400).json({
      success:false,
      message:`'Old Password doesn't match the new Password'`
    })
   }


   //hash the new password here
    const salt=await bcrypt.genSalt(10);
    const newHashedPassword=await bcrypt.hash(newPassword,salt);

    //update user password
    user.password=newHashedPassword
    await user.save();

    res.status(200).json({
      success:true,
      message:'Password Changed Successfully'
    })
  }catch(error){
  res.status(500).json({
      success: false,
      message: "something went wrong.Please try again",
    });
  }
}

module.exports = { registerUser, loginUser,changePassword };
