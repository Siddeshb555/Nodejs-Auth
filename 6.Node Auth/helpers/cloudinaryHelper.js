const cloudinary=require('../config/cloudinary');

const uploadToCloudinary=async(filePath)=>{   //here we recieve the file path
  try{
   const result=await cloudinary.uploader.upload(filePath);
   return{
    url:result.secure_url,
    publicId:result.public_id,
   }
  }catch(error){
     console.error('Error while uploding to clodinary',error);
     throw new Error('Error while uploding to clodinary')
  }
};

module.exports={
    uploadToCloudinary
}