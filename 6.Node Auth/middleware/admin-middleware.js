
const isAdmin=(req,res,next)=>{
   if(req.userInfo.role!=='admin'){
    return res.status(403).json({
        success:false,
        message:'Admin right are required to access this page'
    })

   }
   next();
};
module.exports=isAdmin;