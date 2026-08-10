const Image = require("../models/image");
const { uploadToCloudinary } = require("../helpers/cloudinaryHelper");
const cloudinary=require('../config/cloudinary')
const uploadImageController = async (req, res) => {
  try {
    //check if the file missing in the req object
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File is required.Please upload an Image",
      });
    }

    //upload to cloudinary
    const { url, publicId } = await uploadToCloudinary(req.file.path);

    //store the image url and public id along with the uploaded user id in the database
    const newlyUploadedImage = new Image({
      url,
      publicId,
      uploadedBy: req.userInfo.userId,
    });
    await newlyUploadedImage.save();

    //delete the file from local stoarge
    //  fs.unlinkSync(req.file.path)   //to remove from local stoarge

    res.status(201).json({
      success: true,
      message: "Image Uploaded Successfully",
      image: newlyUploadedImage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong! Please try again",
    });
  }
};

const fetchImagesContoller = async (req, res) => {
  try {
    const page=parseInt(req.query.page) || 1;
    const limit=parseInt(req.query.limit)  || 2;
    const  skip=(page-1)*limit;

    const sortBy=req.query.sortBy || 'createdAt';
    const sortOrder=req.query.sortOrder ==='asc'? 1:-1;
    const totalImages=await Image.countDocuments();
    const totalPages=Math.ceil(totalImages/limit);

    const sortObj={};
    sortObj[sortBy]=sortOrder
    const images = await Image.find().sort(sortObj).skip(skip).limit(limit);
    if (images) {
      res.status(200).json({
        success: true,
        currentPage:page,
        totalPages:totalPages,
        totalImages:totalImages,
        data: images,
      });
    }
  } catch (error) {
    console.log("error", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong! Please try again",
    });
  }
};

const deleteImageController = async (req,res) => {
  try {

    const getCurrentIdofImageToBeDeleted=req.params.id;
    const userId=req.userInfo.userId;
    const image=await Image.findById(getCurrentIdofImageToBeDeleted)
   if(!image){
    return res.status(400).json({
        success:false,
        message:'Image Not Found'
    })
   }

   //check if this image is uploaded by the current user who is trying to delete the image
   if(image.uploadedBy.toString()!== userId){
    return res.status(403).json({
        success:false,
        message:'Your are not authorised to delete it'
    })
   }

   //delete this image first from your cloudinary storage
  await cloudinary.uploader.destroy(image.publicId);

  //delete this image from mongodb database
  await Image.findByIdAndDelete(getCurrentIdofImageToBeDeleted);
  res.status(200).json({
    success:true,
    message:'Image deleted successfully'
  })

  } catch (error) {
    console.log(error)
    res.status(500).json({
      success: false,
      message: "Something went wrong! Please try again",
    });
  }
};
module.exports = {
  uploadImageController,
  fetchImagesContoller,
  deleteImageController
};
