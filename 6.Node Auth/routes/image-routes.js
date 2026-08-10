const express=require('express');
const router=express.Router();
const authMiddleware=require('../middleware/auth-middleware');
const isAdminMiddleware=require('../middleware/admin-middleware')
const multerMiddleware=require('../middleware/upload-middleware')
const {uploadImageController,fetchImagesContoller,deleteImageController}=require('../controllers/imagecontroller')
//upload the image
//here use multer middleware install it
router.post('/upload',authMiddleware,isAdminMiddleware,multerMiddleware.single('image'),uploadImageController)

//get all the images
router.get('/images',authMiddleware,fetchImagesContoller)

//delete image route
//6a702d93e04d81c2dc1a212a
router.delete('/:id',authMiddleware,isAdminMiddleware,deleteImageController)


module.exports=router;